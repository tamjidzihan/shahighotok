from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone

from apps.choices.models import (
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


class CustomChoice(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="custom_choices",
    )
    profile = models.ForeignKey(
        "MatrimonyProfile",
        on_delete=models.CASCADE,
        related_name="custom_choices",
    )
    field_name = models.CharField(max_length=100)
    selected_choice = models.CharField(max_length=150)
    custom_answer = models.CharField(max_length=255)
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
    )
    created_at = models.DateTimeField(default=timezone.now)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=("profile", "field_name"),
                name="custom_choice_profile_field_uniq",
            ),
        ]
        ordering = ("field_name",)
        verbose_name = "Custom answer"
        verbose_name_plural = "Custom answers"

    def __str__(self):
        return f"{self.field_name}: {self.custom_answer}"


class MatrimonyProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="matrimony_profile",
    )
    profile_created_by = models.ForeignKey(
        ProfileCreatedByChoice,
        on_delete=models.PROTECT,
        related_name="profiles",
    )
    looking_for = models.ForeignKey(
        LookingForChoice,
        on_delete=models.PROTECT,
        related_name="profiles",
    )
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    date_of_birth = models.DateField()
    religion = models.ForeignKey(
        ReligionChoice,
        on_delete=models.PROTECT,
        related_name="profiles",
    )
    caste = models.ForeignKey(
        CasteChoice,
        on_delete=models.PROTECT,
        related_name="profiles",
    )
    education = models.ForeignKey(
        EducationChoice,
        on_delete=models.PROTECT,
        related_name="profiles",
    )
    profession = models.ForeignKey(
        ProfessionChoice,
        on_delete=models.PROTECT,
        related_name="profiles",
    )
    marital_status = models.ForeignKey(
        MaritalStatusChoice,
        on_delete=models.PROTECT,
        related_name="profiles",
    )
    have_children = models.ForeignKey(
        ChildrenChoice,
        on_delete=models.PROTECT,
        related_name="profiles",
    )
    present_country = models.ForeignKey(
        Country,
        on_delete=models.PROTECT,
        related_name="profiles",
    )
    present_division = models.ForeignKey(
        Division,
        on_delete=models.PROTECT,
        related_name="profiles",
        null=True,
        blank=True,
    )
    present_district = models.CharField(max_length=100, blank=True)
    present_state = models.CharField(max_length=100, blank=True)
    present_city = models.CharField(max_length=100, blank=True)
    residency_status = models.ForeignKey(
        ResidencyStatusChoice,
        on_delete=models.PROTECT,
        related_name="profiles",
    )
    candidate_phone = models.CharField(max_length=30)
    guardian_phone = models.CharField(max_length=30, blank=True)
    agreed_to_terms = models.BooleanField(default=False)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Matrimony profile"
        verbose_name_plural = "Matrimony profiles"

    def clean(self):
        errors = {}
        if not self.agreed_to_terms:
            errors["agreed_to_terms"] = "Terms acceptance is required."
        if (
            self.religion_id
            and self.caste_id
            and not self.religion.communities.filter(pk=self.caste_id).exists()
        ):
            errors["caste"] = "Choose a caste or community for the selected religion."
        if (
            self.present_division_id
            and self.present_country_id
            and self.present_division.country_id != self.present_country_id
        ):
            errors["present_division"] = (
                "Choose a division that belongs to the selected country."
            )
        if errors:
            raise ValidationError(errors)

    def save(self, *args, **kwargs):
        self.full_clean()
        return super().save(*args, **kwargs)

    def __str__(self):
        name = f"{self.first_name} {self.last_name}".strip()
        return name or self.user.profile_code

    def save_custom_choices(self, custom_choices):
        custom_answers = custom_choices or {}
        field_names = (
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
        for field_name in field_names:
            option = getattr(self, field_name)
            if not option.requires_custom_answer:
                self.custom_choices.filter(field_name=field_name).delete()
                continue
            custom_answer = str(custom_answers.get(field_name, "")).strip()
            if not custom_answer:
                continue
            self.custom_choices.update_or_create(
                field_name=field_name,
                defaults={
                    "user": self.user,
                    "selected_choice": option.label,
                    "custom_answer": custom_answer,
                },
            )

    def age(self):
        today = timezone.localdate()
        return (
            today.year
            - self.date_of_birth.year
            - (
                (today.month, today.day)
                < (self.date_of_birth.month, self.date_of_birth.day)
            )
        )
