from django.urls import path

from .views import (
    ChoiceCategoryView,
    ChoicesListView,
    CountryDivisionsView,
    DependentChoicesView,
    PublicConfigurationsView,
)


urlpatterns = [
    path("", ChoicesListView.as_view(), name="choices-list"),
    path("configurations/", PublicConfigurationsView.as_view(), name="public-configurations"),
    path(
        "countries/<uuid:country_id>/divisions/",
        CountryDivisionsView.as_view(),
        name="country-divisions",
    ),
    path(
        "configurations/<slug:key>/",
        PublicConfigurationsView.as_view(),
        name="public-configuration-detail",
    ),
    path(
        "<slug:category_name>/<uuid:parent_option_id>/children/",
        DependentChoicesView.as_view(),
        name="dependent-choice-options",
    ),
    path("<slug:category_name>/", ChoiceCategoryView.as_view(), name="choice-category"),
]
