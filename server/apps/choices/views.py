from django.core.cache import cache
from django.http import Http404
from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView

from .models import AppConfiguration, Country
from .services import (
    CHOICES_CACHE_SECONDS,
    get_category_payload,
    get_dependent_choices,
    get_public_choices,
    get_public_configurations,
)


class PublicChoicesThrottle(AnonRateThrottle):
    rate = "120/hour"


class ChoicesListView(APIView):
    permission_classes = [permissions.AllowAny]
    throttle_classes = [PublicChoicesThrottle]

    def get(self, request):
        return Response(get_public_choices())


class ChoiceCategoryView(APIView):
    permission_classes = [permissions.AllowAny]
    throttle_classes = [PublicChoicesThrottle]

    def get(self, request, category_name):
        cache_key = f"choices:category:{category_name}"
        payload = cache.get(cache_key)
        if payload is None:
            payload = get_category_payload(category_name)
            if payload is None:
                raise Http404("Choice category not found.")
            cache.set(cache_key, payload, CHOICES_CACHE_SECONDS)
        return Response(payload)


class DependentChoicesView(APIView):
    permission_classes = [permissions.AllowAny]
    throttle_classes = [PublicChoicesThrottle]

    def get(self, request, category_name, parent_option_id):
        options = get_dependent_choices(category_name, parent_option_id)
        return Response(
            {
                "category": category_name,
                "parent_option_id": str(parent_option_id),
                "options": options,
            }
        )


class CountryDivisionsView(APIView):
    permission_classes = [permissions.AllowAny]
    throttle_classes = [PublicChoicesThrottle]

    def get(self, request, country_id):
        country = Country.objects.filter(pk=country_id, is_active=True).first()
        if country is None:
            raise Http404("Active country not found.")
        return Response(
            {
                "country": {
                    "id": str(country.id),
                    "value": country.value,
                    "label": country.label,
                },
                "divisions": get_dependent_choices("division", country.id),
            }
        )


class PublicConfigurationsView(APIView):
    permission_classes = [permissions.AllowAny]
    throttle_classes = [PublicChoicesThrottle]

    def get(self, request, key=None):
        if key is not None:
            configuration = AppConfiguration.objects.filter(
                key=key,
                is_public=True,
            ).first()
            if configuration is None:
                raise Http404("Public configuration not found.")
            return Response({"key": configuration.key, "value": configuration.value})
        return Response(get_public_configurations())
