from django.urls import include, path

from .admin import shahi_admin_site


urlpatterns = [
    path("admin/", shahi_admin_site.urls),
    path("api/auth/", include("apps.accounts.urls")),
    path("api/choices/", include("apps.choices.urls")),
    path("api/", include("apps.profiles.urls")),
]
