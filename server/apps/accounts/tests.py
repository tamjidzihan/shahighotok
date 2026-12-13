from django.utils.text import slugify
from rest_framework import status
from rest_framework.test import APITestCase

from apps.accounts.models import User
from apps.choices.models import (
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
    ReligionChoice,
    ResidencyStatusChoice,
)


class AuthAndRegistrationTests(APITestCase):
    def setUp(self):
        self.created_by = self.create_choice(ProfileCreatedByChoice, "Myself")
        self.parent = self.create_choice(ProfileCreatedByChoice, "Parent")
        self.others = self.create_choice(
            ProfileCreatedByChoice,
            "Others",
            requires_custom_answer=True,
        )
        self.create_choice(LookingForChoice, "Bride")
        self.create_choice(LookingForChoice, "Groom")
        self.muslim = self.create_choice(ReligionChoice, "Muslim")
        self.hindu = self.create_choice(ReligionChoice, "Hindu")
        self.sunny = self.create_choice(CasteChoice, "Sunni")
        self.sunny.religions.add(self.muslim)
        self.create_choice(CasteChoice, "Unrelated Community")
        self.create_choice(EducationChoice, "Bachelor")
        self.create_choice(ProfessionChoice, "Engineer")
        self.create_choice(
            ProfessionChoice,
            "Inactive Profession",
            is_active=False,
        )
        self.create_choice(MaritalStatusChoice, "Never Married")
        self.create_choice(ChildrenChoice, "No Children")
        self.bangladesh = self.create_choice(Country, "Bangladesh")
        self.dhaka = Division.objects.create(
            country=self.bangladesh,
            value="dhaka",
            label="Dhaka",
        )
        self.create_choice(ResidencyStatusChoice, "Citizen")
        AppConfiguration.objects.create(
            key="age_range",
            value={"min": 18, "max": 65},
        )
        AppConfiguration.objects.create(
            key="custom_choice",
            value={
                "triggers": ["Other", "Others"],
                "field_suffix": "_custom",
                "label": "Please specify",
                "placeholder": "Enter your answer",
            },
        )

    @staticmethod
    def create_choice(model, label, **extra_fields):
        return model.objects.create(
            value=slugify(label),
            label=label,
            **extra_fields,
        )

    def registration_payload(self):
        return {
            "email": "member@example.com",
            "password": "StrongPassword123!",
            "password_confirm": "StrongPassword123!",
            "profile_created_by": self.others.value,
            "looking_for": "Groom",
            "first_name": "Test",
            "last_name": "Member",
            "date_of_birth": "2000-01-01",
            "religion": "Muslim",
            "caste": "Sunni",
            "education": "Bachelor",
            "profession": "Engineer",
            "marital_status": "Never Married",
            "have_children": "No Children",
            "present_country": self.bangladesh.value,
            "present_division": self.dhaka.value,
            "present_district": "Dhaka",
            "present_city": "Dhaka",
            "residency_status": "Citizen",
            "candidate_phone": "+8801700000000",
            "agreed_to_terms": True,
            "custom_choices": {"profile_created_by": "Community Elder"},
        }

    def test_registration_creates_user_profile_and_custom_choice(self):
        response = self.client.post(
            "/api/auth/register/",
            self.registration_payload(),
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn("access", response.data["tokens"])
        self.assertTrue(response.data["user"]["profile_code"].startswith("SG"))
        self.assertFalse(response.data["user"]["is_email_verified"])
        self.assertTrue(response.data["user"]["has_profile"])
        profile = User.objects.get(email="member@example.com").matrimony_profile
        self.assertEqual(profile.present_country, self.bangladesh)
        self.assertEqual(profile.present_division, self.dhaka)
        self.assertEqual(
            profile.custom_choices.get(field_name="profile_created_by").custom_answer,
            "Community Elder",
        )

    def test_registration_requires_manual_answer_for_others(self):
        payload = self.registration_payload()
        payload["custom_choices"] = {}
        response = self.client.post("/api/auth/register/", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("profile_created_by", response.data)

    def test_registration_rejects_unknown_or_inactive_choices(self):
        payload = self.registration_payload()
        payload["profession"] = "Not in the database"
        response = self.client.post("/api/auth/register/", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("profession", response.data)

        payload = self.registration_payload()
        payload["profession"] = "Inactive Profession"
        response = self.client.post("/api/auth/register/", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("profession", response.data)

    def test_registration_rejects_community_from_another_religion(self):
        payload = self.registration_payload()
        payload["religion"] = self.hindu.value
        response = self.client.post("/api/auth/register/", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("caste", response.data)

    def test_division_must_belong_to_selected_country(self):
        united_states = self.create_choice(Country, "United States")
        Division.objects.create(
            country=united_states,
            value="california",
            label="California",
        )
        payload = self.registration_payload()
        payload["present_division"] = "California"
        response = self.client.post("/api/auth/register/", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("present_division", response.data)

    def test_registration_enforces_configured_age_range(self):
        payload = self.registration_payload()
        payload["date_of_birth"] = "2015-01-01"
        response = self.client.post("/api/auth/register/", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("date_of_birth", response.data)

    def test_login_by_email_and_profile_code(self):
        register = self.client.post(
            "/api/auth/register/",
            self.registration_payload(),
            format="json",
        )
        profile_code = register.data["user"]["profile_code"]

        email_login = self.client.post(
            "/api/auth/login/",
            {"identifier": "member@example.com", "password": "StrongPassword123!"},
            format="json",
        )
        code_login = self.client.post(
            "/api/auth/login/",
            {"identifier": profile_code, "password": "StrongPassword123!"},
            format="json",
        )
        self.assertEqual(email_login.status_code, status.HTTP_200_OK)
        self.assertEqual(code_login.status_code, status.HTTP_200_OK)
