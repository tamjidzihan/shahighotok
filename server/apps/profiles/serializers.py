from django.utils import timezone
from rest_framework import serializers

from apps.choices.models import (
    AppConfiguration,
    CasteChoice,
    Country,
    Division,
    EducationChoice,
    LookingForChoice,
    MaritalStatusChoice,
    ProfessionChoice,
    ProfileCreatedByChoice,
    ReligionChoice,
    ResidencyStatusChoice,
    ChildrenChoice,
)
from apps.choices.validators import resolve_choice
from .models import MatrimonyProfile


PROFILE_CHOICE_FIELDS = (
    "profile_created_by",
    "looking_for",
    "religion",
    "caste",
    "education",
    "profession",
    "marital_status",
    "have_children",
    "present_country",
    "present_division",
    "residency_status",
)


class ChoiceReferenceField(serializers.Field):
    def __init__(self, model, **kwargs):
        self.model = model
        super().__init__(**kwargs)

    def to_internal_value(self, data):
        if data == "" and self.allow_null:
            return None
        try:
            return resolve_choice(self.model, data)
        except serializers.ValidationError as error:
            raise serializers.ValidationError(error.detail) from error

    def to_representation(self, value):
        return value.label if value is not None else None


class RegistrationProfileSerializer(serializers.ModelSerializer):
    profile_created_by = ChoiceReferenceField(ProfileCreatedByChoice)
    looking_for = ChoiceReferenceField(LookingForChoice)
    religion = ChoiceReferenceField(ReligionChoice)
    caste = ChoiceReferenceField(CasteChoice)
    education = ChoiceReferenceField(EducationChoice)
    profession = ChoiceReferenceField(ProfessionChoice)
    marital_status = ChoiceReferenceField(MaritalStatusChoice)
    have_children = ChoiceReferenceField(ChildrenChoice)
    present_country = ChoiceReferenceField(Country)
    present_division = ChoiceReferenceField(
        Division,
        required=False,
        allow_null=True,
    )
    residency_status = ChoiceReferenceField(ResidencyStatusChoice)
    custom_choices = serializers.DictField(
        child=serializers.CharField(max_length=255, allow_blank=False),
        required=False,
        write_only=True,
    )

    class Meta:
        model = MatrimonyProfile
        fields = (
            "profile_created_by",
            "looking_for",
            "first_name",
            "last_name",
            "date_of_birth",
            "religion",
            "caste",
            "education",
            "profession",
            "marital_status",
            "have_children",
            "present_country",
            "present_division",
            "present_district",
            "present_state",
            "present_city",
            "residency_status",
            "candidate_phone",
            "guardian_phone",
            "agreed_to_terms",
            "custom_choices",
        )

    def validate_agreed_to_terms(self, value):
        if not value:
            raise serializers.ValidationError("Terms acceptance is required.")
        return value

    def validate_date_of_birth(self, value):
        configuration = AppConfiguration.objects.filter(
            key="age_range",
            is_public=True,
        ).first()
        if configuration is None:
            raise serializers.ValidationError("Age range configuration is unavailable.")
        today = timezone.localdate()
        age = today.year - value.year - (
            (today.month, today.day) < (value.month, value.day)
        )
        minimum = configuration.value["min"]
        maximum = configuration.value["max"]
        if age < minimum or age > maximum:
            raise serializers.ValidationError(
                f"Age must be between {minimum} and {maximum}."
            )
        return value

    def validate(self, attrs):
        attrs = super().validate(attrs)
        religion = attrs.get("religion")
        if religion is None and self.instance:
            religion = self.instance.religion
        caste = attrs.get("caste")
        if caste is None and self.instance:
            caste = self.instance.caste
        if (
            religion
            and caste
            and not religion.communities.filter(pk=caste.pk).exists()
        ):
            raise serializers.ValidationError(
                {"caste": "Choose a caste or community for the selected religion."}
            )

        country = attrs.get("present_country")
        if country is None and self.instance:
            country = self.instance.present_country
        division = attrs.get("present_division")
        if division is None and self.instance:
            division = self.instance.present_division

        if division and country and division.country_id != country.id:
            raise serializers.ValidationError(
                {
                    "present_division": (
                        "Choose a division that belongs to the selected country."
                    )
                }
            )
        if (
            country
            and country.divisions.filter(is_active=True).exists()
            and division is None
        ):
            raise serializers.ValidationError(
                {"present_division": "Choose a division for the selected country."}
            )

        custom_choices = attrs.get("custom_choices", {})
        unknown_fields = set(custom_choices) - set(PROFILE_CHOICE_FIELDS)
        if unknown_fields:
            field_name = sorted(unknown_fields)[0]
            raise serializers.ValidationError(
                {"custom_choices": f"Unknown custom-choice field '{field_name}'."}
            )

        existing_custom_choices = (
            {
                choice.field_name: (choice.selected_choice, choice.custom_answer)
                for choice in self.instance.custom_choices.all()
            }
            if self.instance
            else {}
        )
        normalized_custom_choices = {}
        for field_name, answer in custom_choices.items():
            option = attrs.get(field_name)
            if option is None and self.instance:
                option = getattr(self.instance, field_name)
            if option is None or not option.requires_custom_answer:
                raise serializers.ValidationError(
                    {"custom_choices": f"A custom answer is not allowed for {field_name}."}
                )
            normalized_custom_choices[field_name] = answer.strip()

        for field_name in PROFILE_CHOICE_FIELDS:
            option = attrs.get(field_name)
            if option is None and self.instance:
                option = getattr(self.instance, field_name)
            if option is None or not option.requires_custom_answer:
                continue
            supplied = normalized_custom_choices.get(field_name)
            existing = existing_custom_choices.get(field_name)
            existing_answer = (
                existing[1]
                if existing and existing[0].casefold() == option.label.casefold()
                else None
            )
            if not supplied and not existing_answer:
                raise serializers.ValidationError(
                    {field_name: "Please provide a custom answer for this choice."}
                )

        if "custom_choices" in attrs:
            attrs["custom_choices"] = normalized_custom_choices
        return attrs


class MatrimonyProfileSerializer(RegistrationProfileSerializer):
    age = serializers.SerializerMethodField()
    profile_code = serializers.CharField(source="user.profile_code", read_only=True)
    is_verified_member = serializers.BooleanField(
        source="user.is_email_verified",
        read_only=True,
    )

    class Meta(RegistrationProfileSerializer.Meta):
        fields = (
            "id",
            "profile_code",
            "age",
            "is_verified_member",
        ) + RegistrationProfileSerializer.Meta.fields

    def get_age(self, obj):
        return obj.age()


class MatrimonyProfileSummarySerializer(serializers.ModelSerializer):
    age = serializers.SerializerMethodField()
    profile_code = serializers.CharField(source="user.profile_code", read_only=True)
    is_verified_member = serializers.BooleanField(
        source="user.is_email_verified",
        read_only=True,
    )
    looking_for = ChoiceReferenceField(LookingForChoice, read_only=True)
    religion = ChoiceReferenceField(ReligionChoice, read_only=True)
    caste = ChoiceReferenceField(CasteChoice, read_only=True)
    education = ChoiceReferenceField(EducationChoice, read_only=True)
    profession = ChoiceReferenceField(ProfessionChoice, read_only=True)
    marital_status = ChoiceReferenceField(MaritalStatusChoice, read_only=True)
    present_country = ChoiceReferenceField(Country, read_only=True)
    present_division = ChoiceReferenceField(Division, read_only=True)

    class Meta:
        model = MatrimonyProfile
        fields = (
            "id",
            "profile_code",
            "looking_for",
            "age",
            "religion",
            "caste",
            "education",
            "profession",
            "marital_status",
            "present_country",
            "present_division",
            "present_city",
            "is_verified_member",
        )

    def get_age(self, obj):
        return obj.age()
