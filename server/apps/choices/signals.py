from django.core.cache import cache
from django.db.models.signals import m2m_changed, post_delete, post_save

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


CHOICE_MODELS = (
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


def invalidate_public_choice_cache(sender, **kwargs):
    cache.delete_many(
        [
            "choices:all",
            "choices:configurations",
            *(
                f"choices:category:{category_name}"
                for category_name in (
                    "profile_created_by",
                    "looking_for",
                    "religion",
                    "caste",
                    "education",
                    "profession",
                    "marital_status",
                    "children",
                    "country",
                    "division",
                    "residency_status",
                )
            ),
        ]
    )


for choice_model in CHOICE_MODELS:
    post_save.connect(
        invalidate_public_choice_cache,
        sender=choice_model,
        dispatch_uid=f"choices.cache_save.{choice_model._meta.label_lower}",
    )
    post_delete.connect(
        invalidate_public_choice_cache,
        sender=choice_model,
        dispatch_uid=f"choices.cache_delete.{choice_model._meta.label_lower}",
    )

m2m_changed.connect(
    invalidate_public_choice_cache,
    sender=ReligionChoice.communities.through,
    dispatch_uid="choices.cache_religion_communities",
)
