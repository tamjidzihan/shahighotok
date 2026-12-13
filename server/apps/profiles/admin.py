from django.contrib import admin

from config.admin import shahi_admin_site
from .models import CustomChoice, MatrimonyProfile


class CustomChoiceAdmin(admin.ModelAdmin):
    list_display = ("field_name", "selected_choice", "custom_answer", "status", "profile")
    list_filter = ("status", "field_name")
    search_fields = (
        "field_name",
        "selected_choice",
        "custom_answer",
        "profile__first_name",
        "profile__last_name",
        "profile__user__email",
    )
    list_editable = ("status",)
    readonly_fields = (
        "user",
        "profile",
        "field_name",
        "selected_choice",
        "custom_answer",
        "created_at",
    )
    actions = ("approve_choices", "reject_choices")
    date_hierarchy = "created_at"

    @admin.action(description="Approve selected custom answers")
    def approve_choices(self, request, queryset):
        updated = queryset.update(status="approved")
        self.message_user(request, f"{updated} custom answer(s) approved.")

    @admin.action(description="Reject selected custom answers")
    def reject_choices(self, request, queryset):
        updated = queryset.update(status="rejected")
        self.message_user(request, f"{updated} custom answer(s) rejected.")


class MatrimonyProfileAdmin(admin.ModelAdmin):
    list_display = (
        "full_name",
        "user",
        "profile_code",
        "looking_for",
        "religion",
        "present_country",
        "created_at",
    )
    list_filter = (
        "looking_for",
        "religion",
        "marital_status",
        "present_country",
        "present_division",
        "agreed_to_terms",
        "created_at",
    )
    search_fields = (
        "user__email",
        "user__profile_code",
        "first_name",
        "last_name",
        "candidate_phone",
        "guardian_phone",
    )
    readonly_fields = ("created_at", "updated_at")
    list_select_related = ("user", "present_country", "present_division")
    date_hierarchy = "created_at"

    @admin.display(description="Member")
    def full_name(self, obj):
        return f"{obj.first_name} {obj.last_name}".strip()

    @admin.display(description="Profile code")
    def profile_code(self, obj):
        return obj.user.profile_code


shahi_admin_site.register(CustomChoice, CustomChoiceAdmin)
shahi_admin_site.register(MatrimonyProfile, MatrimonyProfileAdmin)
