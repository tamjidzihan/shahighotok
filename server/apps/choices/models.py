import uuid

from django.core.exceptions import ValidationError
from django.db import models
from django.utils.text import slugify


class ChoiceValue(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    value = models.CharField(max_length=150)
    label = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    is_system = models.BooleanField(default=False)
    requires_custom_answer = models.BooleanField(default=False)
    sort_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True
        ordering = ("sort_order", "label")

    def clean(self):
        if self.value:
            self.value = slugify(self.value) or self.value.strip().lower()

    def save(self, *args, **kwargs):
        self.full_clean()
        return super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        if self.is_system:
            raise ValidationError("System choices cannot be deleted.")
        return super().delete(*args, **kwargs)

    def __str__(self):
        return self.label


class SingleChoiceValue(ChoiceValue):
    value = models.CharField(max_length=150, unique=True)

    class Meta(ChoiceValue.Meta):
        abstract = True


class ProfileCreatedByChoice(SingleChoiceValue):
    class Meta(SingleChoiceValue.Meta):
        verbose_name = "Profile created by choice"
        verbose_name_plural = "Profile created by choices"


class LookingForChoice(SingleChoiceValue):
    class Meta(SingleChoiceValue.Meta):
        verbose_name = "Looking for choice"
        verbose_name_plural = "Looking for choices"


class ReligionChoice(SingleChoiceValue):
    communities = models.ManyToManyField(
        "CasteChoice",
        through="ReligionCommunity",
        related_name="religions",
        blank=True,
    )

    class Meta(SingleChoiceValue.Meta):
        verbose_name = "Religion"
        verbose_name_plural = "Religions"


class CasteChoice(SingleChoiceValue):
    class Meta(SingleChoiceValue.Meta):
        verbose_name = "Caste or community"
        verbose_name_plural = "Castes and communities"


class ReligionCommunity(models.Model):
    religion = models.ForeignKey(
        ReligionChoice,
        on_delete=models.CASCADE,
        related_name="community_links",
    )
    community = models.ForeignKey(
        CasteChoice,
        on_delete=models.CASCADE,
        related_name="religion_links",
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=("religion", "community"),
                name="religion_community_uniq",
            ),
        ]
        verbose_name = "Religion community"
        verbose_name_plural = "Religion communities"

    def __str__(self):
        return f"{self.religion.label}: {self.community.label}"


class MaritalStatusChoice(SingleChoiceValue):
    class Meta(SingleChoiceValue.Meta):
        verbose_name = "Marital status"
        verbose_name_plural = "Marital statuses"


class ChildrenChoice(SingleChoiceValue):
    class Meta(SingleChoiceValue.Meta):
        verbose_name = "Children choice"
        verbose_name_plural = "Children choices"


class ResidencyStatusChoice(SingleChoiceValue):
    class Meta(SingleChoiceValue.Meta):
        verbose_name = "Residency status"
        verbose_name_plural = "Residency statuses"


class EducationChoice(SingleChoiceValue):
    class Meta(SingleChoiceValue.Meta):
        verbose_name = "Education choice"
        verbose_name_plural = "Education choices"


class ProfessionChoice(SingleChoiceValue):
    class Meta(SingleChoiceValue.Meta):
        verbose_name = "Profession"
        verbose_name_plural = "Professions"


class Country(SingleChoiceValue):
    class Meta(SingleChoiceValue.Meta):
        verbose_name = "Country"
        verbose_name_plural = "Countries"


class Division(ChoiceValue):
    country = models.ForeignKey(
        Country,
        on_delete=models.PROTECT,
        related_name="divisions",
    )

    class Meta(ChoiceValue.Meta):
        constraints = [
            models.UniqueConstraint(
                fields=("country", "value"),
                name="division_country_value_uniq",
            ),
        ]
        indexes = [
            models.Index(
                fields=("country", "is_active", "sort_order"),
                name="division_country_active_idx",
            ),
        ]
        verbose_name = "Division"
        verbose_name_plural = "Divisions"

    def __str__(self):
        return f"{self.label} — {self.country.label}"


class AppConfiguration(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    key = models.CharField(max_length=150, unique=True)
    value = models.JSONField(default=dict)
    description = models.TextField(blank=True)
    is_public = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ("key",)
        verbose_name = "Application configuration"
        verbose_name_plural = "Application configurations"

    def clean(self):
        if not isinstance(self.value, dict):
            raise ValidationError({"value": "Configuration value must be a JSON object."})
        if self.key == "age_range":
            minimum = self.value.get("min")
            maximum = self.value.get("max")
            if (
                not isinstance(minimum, int)
                or isinstance(minimum, bool)
                or not isinstance(maximum, int)
                or isinstance(maximum, bool)
                or minimum < 0
                or maximum < minimum
            ):
                raise ValidationError(
                    {"value": "Age range must contain integer min/max with max >= min."}
                )
        elif self.key == "custom_choice":
            triggers = self.value.get("triggers")
            if not isinstance(triggers, list) or not all(
                isinstance(trigger, str) and trigger.strip() for trigger in triggers
            ):
                raise ValidationError(
                    {"value": "Custom choice triggers must be non-empty strings."}
                )
            for field in ("field_suffix", "label", "placeholder"):
                if not isinstance(self.value.get(field), str) or not self.value[field].strip():
                    raise ValidationError(
                        {"value": f"Custom choice '{field}' must be a non-empty string."}
                    )

    def save(self, *args, **kwargs):
        self.full_clean()
        return super().save(*args, **kwargs)

    def __str__(self):
        return self.key
