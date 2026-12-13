from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from config.admin import shahi_admin_site
from .models import User


class CustomUserAdmin(UserAdmin):
    ordering = ("email",)
    list_display = (
        "email",
        "profile_code",
        "is_email_verified",
        "is_active",
        "is_staff",
        "created_at",
    )
    list_filter = ("is_email_verified", "is_active", "is_staff", "created_at")
    search_fields = ("email", "profile_code")
    readonly_fields = ("profile_code", "created_at", "updated_at", "last_login")
    list_select_related = True
    actions = ("verify_emails", "deactivate_users", "activate_users")
    fieldsets = (
        (None, {"fields": ("email", "password")}),
        (
            "Profile",
            {
                "fields": (
                    "profile_code",
                    "is_email_verified",
                    "created_at",
                    "updated_at",
                )
            },
        ),
        (
            "Permissions",
            {
                "fields": (
                    "is_active",
                    "is_staff",
                    "is_superuser",
                    "groups",
                    "user_permissions",
                )
            },
        ),
    )
    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": (
                    "email",
                    "password1",
                    "password2",
                    "profile_code",
                    "is_email_verified",
                ),
            },
        ),
    )

    @admin.action(description="Mark selected emails as verified")
    def verify_emails(self, request, queryset):
        updated = queryset.update(is_email_verified=True)
        self.message_user(request, f"{updated} member account(s) verified.")

    @admin.action(description="Activate selected accounts")
    def activate_users(self, request, queryset):
        updated = queryset.update(is_active=True)
        self.message_user(request, f"{updated} member account(s) activated.")

    @admin.action(description="Deactivate selected accounts")
    def deactivate_users(self, request, queryset):
        updated = queryset.exclude(pk=request.user.pk).update(is_active=False)
        self.message_user(request, f"{updated} member account(s) deactivated.")


shahi_admin_site.register(User, CustomUserAdmin)
