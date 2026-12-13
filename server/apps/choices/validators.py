from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import serializers


def resolve_choice(model, submitted_value, *, require_active=True):
    choices = model.objects.all()
    if require_active:
        choices = choices.filter(is_active=True)

    try:
        choice = choices.filter(pk=submitted_value).first()
    except (DjangoValidationError, TypeError, ValueError):
        choice = None
    if choice is None:
        choice = choices.filter(value__iexact=str(submitted_value)).first()
    if choice is None:
        choice = choices.filter(label__iexact=str(submitted_value)).first()
    if choice is None:
        raise serializers.ValidationError(
            "Select an active choice from the available options."
        )
    return choice
