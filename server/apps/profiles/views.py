import calendar
from datetime import date

from django.utils import timezone
from rest_framework import permissions, serializers, status
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.choices.models import (
    AppConfiguration,
    Country,
    Division,
    EducationChoice,
    LookingForChoice,
    ProfessionChoice,
    ReligionChoice,
)
from apps.choices.validators import resolve_choice
from .models import MatrimonyProfile
from .serializers import (
    MatrimonyProfileSerializer,
    MatrimonyProfileSummarySerializer,
)


class ProfileView(APIView):
    def get(self, request):
        try:
            profile = request.user.matrimony_profile
        except MatrimonyProfile.DoesNotExist:
            return Response({"detail": "Profile not found."}, status=status.HTTP_404_NOT_FOUND)
        return Response(MatrimonyProfileSerializer(profile).data)

    def post(self, request):
        if hasattr(request.user, "matrimony_profile"):
            return Response(
                {"detail": "Profile already exists."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        return self.update_profile(request)

    def patch(self, request):
        return self.update_profile(request)

    def update_profile(self, request):
        profile = getattr(request.user, "matrimony_profile", None)
        serializer = MatrimonyProfileSerializer(
            profile,
            data=request.data,
            partial=profile is not None,
        )
        serializer.is_valid(raise_exception=True)
        custom_choices = serializer.validated_data.pop("custom_choices", {})
        if profile is None:
            profile = MatrimonyProfile.objects.create(
                user=request.user,
                **serializer.validated_data,
            )
        else:
            for field_name, value in serializer.validated_data.items():
                setattr(profile, field_name, value)
            profile.save()
        profile.save_custom_choices(custom_choices)
        return Response(MatrimonyProfileSerializer(profile).data)


class ProfileSearchView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        profiles = MatrimonyProfile.objects.select_related(
            "user",
            "looking_for",
            "religion",
            "caste",
            "education",
            "profession",
            "marital_status",
            "present_country",
            "present_division",
        ).order_by("-created_at", "pk")
        choice_filters = {
            "looking_for": ("looking_for", LookingForChoice),
            "religion": ("religion", ReligionChoice),
            "country": ("present_country", Country),
            "division": ("present_division", Division),
            "education": ("education", EducationChoice),
            "profession": ("profession", ProfessionChoice),
        }
        selected_choices = {}
        for parameter, (field_name, model) in choice_filters.items():
            submitted_value = request.query_params.get(parameter)
            if not submitted_value:
                continue
            try:
                option = resolve_choice(model, submitted_value)
            except serializers.ValidationError as error:
                raise serializers.ValidationError(
                    {parameter: "Select an active option from this category."}
                ) from error
            selected_choices[parameter] = option
            profiles = profiles.filter(**{field_name: option})

        country = selected_choices.get("country")
        division = selected_choices.get("division")
        if country and division and division.country_id != country.id:
            raise serializers.ValidationError(
                {"division": "Choose a division that belongs to the selected country."}
            )

        minimum_age = self._query_age(request, "min_age")
        maximum_age = self._query_age(request, "max_age")
        if minimum_age is not None or maximum_age is not None:
            configuration = AppConfiguration.objects.filter(
                key="age_range",
                is_public=True,
            ).first()
            if configuration is None:
                raise serializers.ValidationError(
                    {"age": "Age range configuration is unavailable."}
                )
            allowed_minimum = configuration.value["min"]
            allowed_maximum = configuration.value["max"]
            for parameter, age in (
                ("min_age", minimum_age),
                ("max_age", maximum_age),
            ):
                if age is not None and not allowed_minimum <= age <= allowed_maximum:
                    raise serializers.ValidationError(
                        {
                            parameter: (
                                f"Age must be between {allowed_minimum} "
                                f"and {allowed_maximum}."
                            )
                        }
                    )
            if (
                minimum_age is not None
                and maximum_age is not None
                and minimum_age > maximum_age
            ):
                raise serializers.ValidationError(
                    {"max_age": "Maximum age must be greater than or equal to minimum age."}
                )
            today = timezone.localdate()
            if minimum_age is not None:
                profiles = profiles.filter(
                    date_of_birth__lte=self._birthday_cutoff(today, minimum_age)
                )
            if maximum_age is not None:
                profiles = profiles.filter(
                    date_of_birth__gt=self._birthday_cutoff(today, maximum_age + 1)
                )

        paginator = PageNumberPagination()
        page = paginator.paginate_queryset(profiles, request)
        serializer = MatrimonyProfileSummarySerializer(page, many=True)
        return paginator.get_paginated_response(serializer.data)

    @staticmethod
    def _query_age(request, parameter):
        value = request.query_params.get(parameter)
        if value is None:
            return None
        try:
            age = int(value)
        except (TypeError, ValueError) as error:
            raise serializers.ValidationError(
                {parameter: "Enter a whole number."}
            ) from error
        if age < 0:
            raise serializers.ValidationError({parameter: "Age cannot be negative."})
        return age

    @staticmethod
    def _birthday_cutoff(today, years):
        target_year = today.year - years
        day = min(today.day, calendar.monthrange(target_year, today.month)[1])
        return date(target_year, today.month, day)
