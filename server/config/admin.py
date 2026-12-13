from django.contrib.admin import AdminSite


class ShahiGhotokAdminSite(AdminSite):
    site_header = "ShahiGhotok Administration"
    site_title = "ShahiGhotok Admin"
    index_title = "Platform Control Panel"
    site_url = "/"

    def each_context(self, request):
        context = super().each_context(request)
        from apps.accounts.models import User
        from apps.profiles.models import CustomChoice, MatrimonyProfile

        context.update({
            "admin_brand_name": "ShahiGhotok",
            "admin_brand_tagline": "Matrimonial Platform",
            "admin_stats": {
                "members": User.objects.count(),
                "profiles": MatrimonyProfile.objects.count(),
                "verified": User.objects.filter(is_email_verified=True).count(),
                "pending_choices": CustomChoice.objects.filter(status="pending").count(),
            },
        })
        return context


shahi_admin_site = ShahiGhotokAdminSite(name="shahi_admin")
