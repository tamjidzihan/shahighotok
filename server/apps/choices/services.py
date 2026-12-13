from django.core.cache import cache

from .models import (
    AppConfiguration,
    CasteChoice,
    ChildrenChoice,
    Country,
    Division,
    EducationChoice,
    LookingForChoice,
    MaritalStatusChoice,
    ProfessionChoice,
    ProfileCreatedByChoice,
    ReligionCommunity,
    ReligionChoice,
    ResidencyStatusChoice,
)


CHOICES_CACHE_SECONDS = 300
CHOICE_CATEGORY_SPECS = (
    ("profile_created_by", "Profile created by", ProfileCreatedByChoice, True),
    ("looking_for", "Looking for", LookingForChoice, True),
    ("religion", "Religion", ReligionChoice, True),
    ("caste", "Caste or community", CasteChoice, True),
    ("education", "Education", EducationChoice, True),
    ("profession", "Profession", ProfessionChoice, True),
    ("marital_status", "Marital status", MaritalStatusChoice, True),
    ("children", "Children", ChildrenChoice, True),
    ("country", "Country", Country, True),
    ("division", "Division", Division, False),
    ("residency_status", "Residency status", ResidencyStatusChoice, True),
)


def _option_data(option):
    data = {
        "id": str(option.id),
        "value": option.value,
        "label": option.label,
        "sort_order": option.sort_order,
        "requires_custom_answer": option.requires_custom_answer,
    }
    if isinstance(option, Division):
        data["country"] = {
            "id": str(option.country_id),
            "value": option.country.value,
            "label": option.country.label,
        }
    return data


def _category_data(name, label, options, *, required):
    custom_options = [option for option in options if option.requires_custom_answer]
    return {
        "name": name,
        "label": label,
        "description": "",
        "is_required": required,
        "allow_custom": bool(custom_options),
        "custom_choice_config": (
            get_public_configurations().get("custom_choice", {})
            if custom_options
            else {}
        ),
        "options": [_option_data(option) for option in options],
    }


def get_public_configurations():
    cached = cache.get("choices:configurations")
    if cached is not None:
        return cached
    configurations = {
        entry.key: entry.value
        for entry in AppConfiguration.objects.filter(is_public=True).order_by("key")
    }
    cache.set("choices:configurations", configurations, CHOICES_CACHE_SECONDS)
    return configurations


def _category_options(model):
    options = model.objects.filter(is_active=True)
    if model is Division:
        options = options.filter(country__is_active=True).select_related("country")
    return list(options.order_by("sort_order", "label"))


def get_public_choices():
    cached = cache.get("choices:all")
    if cached is not None:
        return cached

    categories = []
    category_options = {}
    for name, label, model, required in CHOICE_CATEGORY_SPECS:
        options = _category_options(model)
        category_options[name] = options
        categories.append(
            _category_data(name, label, options, required=required)
        )

    relationships = [
        {
            "parent_category": "country",
            "parent_option_id": str(division.country_id),
            "child_category": "division",
            "child_option_id": str(division.id),
            "sort_order": division.sort_order,
        }
        for division in Division.objects.filter(
            is_active=True,
            country__is_active=True,
        ).order_by("country__sort_order", "country__label", "sort_order", "label")
    ]
    relationships.extend(
        {
            "parent_category": "religion",
            "parent_option_id": str(link.religion.pk),
            "child_category": "caste",
            "child_option_id": str(link.community.pk),
            "sort_order": link.community.sort_order,
        }
        for link in ReligionCommunity.objects.filter(
            religion__is_active=True,
            community__is_active=True,
        )
        .select_related("community")
        .order_by(
            "religion__sort_order",
            "religion__label",
            "community__sort_order",
            "community__label",
        )
    )
    configurations = get_public_configurations()
    result = {
        "categories": categories,
        "relationships": relationships,
        "configurations": configurations,
    }

    legacy_names = {
        "profile_created_by": "profile_created_by",
        "looking_for": "looking_for",
        "religion": "religions",
        "caste": "castes",
        "education": "educations",
        "profession": "professions",
        "marital_status": "marital_statuses",
        "children": "children_options",
        "country": "countries",
        "division": "divisions",
        "residency_status": "residency_statuses",
    }
    for category_name, legacy_name in legacy_names.items():
        result[legacy_name] = [
            option.label for option in category_options[category_name]
        ]
    result["divisions_bd"] = [
        division.label
        for division in category_options["division"]
        if division.country.value == "bangladesh"
    ]
    country_divisions = {
        country.label: [] for country in category_options["country"]
    }
    for division in category_options["division"]:
        country_divisions[division.country.label].append(division.label)
    result["country_divisions"] = country_divisions
    result["age_range"] = configurations.get("age_range", {})
    result["custom_choice"] = configurations.get("custom_choice", {})
    cache.set("choices:all", result, CHOICES_CACHE_SECONDS)
    return result


def get_category_payload(category_name):
    specification = next(
        (spec for spec in CHOICE_CATEGORY_SPECS if spec[0] == category_name),
        None,
    )
    if specification is None:
        return None
    name, label, model, required = specification
    return _category_data(
        name,
        label,
        _category_options(model),
        required=required,
    )


def get_dependent_choices(category_name, parent_option_id):
    if category_name == "division":
        return [
            _option_data(division)
            for division in Division.objects.filter(
                country_id=parent_option_id,
                country__is_active=True,
                is_active=True,
            )
            .select_related("country")
            .order_by("sort_order", "label")
        ]
    if category_name == "caste":
        return [
            _option_data(community)
            for community in CasteChoice.objects.filter(
                religions__id=parent_option_id,
                religions__is_active=True,
                is_active=True,
            )
            .distinct()
            .order_by("sort_order", "label")
        ]
    return []
