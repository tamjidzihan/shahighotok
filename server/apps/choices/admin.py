from django import forms
from django.contrib import admin, messages
from django.core.exceptions import ValidationError
from django.forms.models import BaseInlineFormSet
from django.utils.text import slugify

from config.admin import shahi_admin_site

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


class ChoiceValueAdminForm(forms.ModelForm):
    value = forms.CharField(
        required=False,
        help_text="Optional. Leave blank to create this value from the label.",
    )

    class Meta:
        model = Country
        fields = "__all__"

    def clean(self):
        cleaned_data = super().clean()
        label = cleaned_data.get("label", "")
        if not cleaned_data.get("value") and label:
            cleaned_data["value"] = slugify(label) or label.strip().lower()
        return cleaned_data


def choice_value_form(model):
    meta = type("Meta", (ChoiceValueAdminForm.Meta,), {"model": model})
    return type(
        f"{model.__name__}ChoiceValueAdminForm",
        (ChoiceValueAdminForm,),
        {"Meta": meta},
    )


class SystemChoiceInlineFormSet(BaseInlineFormSet):
    def clean(self):
        super().clean()
        for form in self.forms:
            if (
                self.can_delete
                and form.cleaned_data.get("DELETE")
                and form.instance.pk
                and form.instance.is_system
            ):
                raise ValidationError(
                    "Seeded choices cannot be deleted. Deactivate them instead."
                )


class DivisionInline(admin.TabularInline):
    model = Division
    form = choice_value_form(Division)
    formset = SystemChoiceInlineFormSet
    extra = 1
    fields = ("label", "value", "is_active", "is_system", "sort_order")
    ordering = ("sort_order", "label")


class ChoiceValueAdmin(admin.ModelAdmin):
    list_display = (
        "label",
        "value",
        "is_active",
        "requires_custom_answer",
        "is_system",
        "sort_order",
    )
    list_filter = ("is_active", "requires_custom_answer", "is_system")
    search_fields = ("label", "value", "description")
    list_editable = ("is_active", "sort_order")
    ordering = ("sort_order", "label")
    readonly_fields = ("id", "created_at", "updated_at")

    def get_form(self, request, obj=None, **kwargs):
        kwargs["form"] = choice_value_form(self.model)
        return super().get_form(request, obj, **kwargs)

    def has_delete_permission(self, request, obj=None):
        return super().has_delete_permission(request, obj) and not (
            obj and obj.is_system
        )

    def delete_queryset(self, request, queryset):
        protected = queryset.filter(is_system=True).count()
        deletable = queryset.filter(is_system=False)
        count = deletable.count()
        deletable.delete()
        if protected:
            self.message_user(
                request,
                f"{protected} seeded choice(s) were protected from deletion.",
                level=messages.WARNING,
            )
        if count:
            self.message_user(request, f"{count} choice(s) deleted.")

    def delete_model(self, request, obj):
        if obj.is_system:
            self.message_user(
                request,
                "Seeded choices cannot be deleted. Deactivate the choice instead.",
                level=messages.WARNING,
            )
            return
        super().delete_model(request, obj)


class CountryAdmin(ChoiceValueAdmin):
    inlines = (DivisionInline,)


class ReligionCommunityInline(admin.TabularInline):
    model = ReligionCommunity
    autocomplete_fields = ("community",)
    extra = 1


class ReligionChoiceAdmin(ChoiceValueAdmin):
    inlines = (ReligionCommunityInline,)


class CasteChoiceAdmin(ChoiceValueAdmin):
    list_filter = ("religions", "is_active", "requires_custom_answer", "is_system")


class DivisionAdmin(ChoiceValueAdmin):
    list_display = (
        "label",
        "value",
        "country",
        "is_active",
        "is_system",
        "sort_order",
    )
    list_filter = ("country", "is_active", "is_system")
    search_fields = ("label", "value", "country__label")
    autocomplete_fields = ("country",)


class AppConfigurationAdmin(admin.ModelAdmin):
    list_display = ("key", "is_public", "updated_at")
    list_filter = ("is_public", "updated_at")
    search_fields = ("key", "description")
    readonly_fields = ("id", "updated_at")
    ordering = ("key",)


for choice_model in (
    ProfileCreatedByChoice,
    LookingForChoice,
    MaritalStatusChoice,
    ChildrenChoice,
    ResidencyStatusChoice,
    EducationChoice,
    ProfessionChoice,
):
    shahi_admin_site.register(choice_model, ChoiceValueAdmin)

shahi_admin_site.register(ReligionChoice, ReligionChoiceAdmin)
shahi_admin_site.register(CasteChoice, CasteChoiceAdmin)
shahi_admin_site.register(Country, CountryAdmin)
shahi_admin_site.register(Division, DivisionAdmin)
shahi_admin_site.register(AppConfiguration, AppConfigurationAdmin)
