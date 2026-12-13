from django.apps import AppConfig


class ChoicesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "apps.choices"
    verbose_name = "Choice Management"

    def ready(self):
        from . import signals
