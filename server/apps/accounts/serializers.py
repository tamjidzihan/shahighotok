from django.contrib.auth import authenticate
from django.contrib.auth.tokens import default_token_generator
from django.db import transaction
from django.utils.encoding import force_str
from django.utils.http import urlsafe_base64_decode
from rest_framework import serializers
from rest_framework_simplejwt.tokens import RefreshToken

from apps.profiles.models import MatrimonyProfile
from apps.profiles.serializers import RegistrationProfileSerializer
from .models import User


def generate_profile_code():
    import secrets

    while True:
        code = f"SG{secrets.randbelow(90000000) + 10000000}"
        if not User.objects.filter(profile_code=code).exists():
            return code


class UserAccountSerializer(serializers.ModelSerializer):
    has_profile = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = (
            "id",
            "profile_code",
            "email",
            "is_email_verified",
            "has_profile",
        )
        read_only_fields = fields

    def get_has_profile(self, obj):
        return hasattr(obj, "matrimony_profile")


class RegisterSerializer(RegistrationProfileSerializer):
    email = serializers.EmailField(write_only=True)
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)

    class Meta(RegistrationProfileSerializer.Meta):
        fields = (
            "email",
            "password",
            "password_confirm",
        ) + RegistrationProfileSerializer.Meta.fields

    def validate_email(self, value):
        value = value.strip().lower()
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value

    def validate(self, attrs):
        attrs = super().validate(attrs)
        if attrs["password"] != attrs["password_confirm"]:
            raise serializers.ValidationError(
                {"password_confirm": "Password confirmation does not match."}
            )
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        email = validated_data.pop("email")
        password = validated_data.pop("password")
        validated_data.pop("password_confirm")
        custom_choices = validated_data.pop("custom_choices", {})

        user = User.objects.create_user(
            email=email,
            password=password,
            profile_code=generate_profile_code(),
        )
        profile = MatrimonyProfile.objects.create(user=user, **validated_data)
        profile.save_custom_choices(custom_choices)
        return user


class LoginSerializer(serializers.Serializer):
    identifier = serializers.CharField()
    password = serializers.CharField(write_only=True)
    remember_me = serializers.BooleanField(required=False, default=False)

    def validate(self, attrs):
        identifier = attrs["identifier"].strip()
        try:
            if "@" in identifier:
                email = identifier.lower()
            else:
                email = User.objects.only("email").get(profile_code__iexact=identifier).email
        except User.DoesNotExist:
            raise serializers.ValidationError("Invalid credentials.")

        user = authenticate(email=email, password=attrs["password"])
        if not user:
            raise serializers.ValidationError("Invalid credentials.")
        attrs["user"] = user
        return attrs


class VerifyEmailSerializer(serializers.Serializer):
    uid = serializers.CharField()
    token = serializers.CharField()

    def validate(self, attrs):
        try:
            uid = force_str(urlsafe_base64_decode(attrs["uid"]))
            user = User.objects.get(pk=uid)
        except (TypeError, ValueError, OverflowError, User.DoesNotExist):
            raise serializers.ValidationError({"uid": "Invalid verification link."})

        if not default_token_generator.check_token(user, attrs["token"]):
            raise serializers.ValidationError({"token": "Invalid or expired verification link."})
        attrs["user"] = user
        return attrs
