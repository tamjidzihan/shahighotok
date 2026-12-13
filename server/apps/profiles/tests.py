import calendar
from datetime import date

from django.core.exceptions import ValidationError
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
from apps.profiles.models import MatrimonyProfile


class ChoiceCatalogTests(APITestCase):
    def setUp(self):
        self.bangladesh = self.make_choice(Country, "Bangladesh")
        self.united_states = self.make_choice(Country, "United States")
        self.dhaka = Division.objects.create(
            country=self.bangladesh,
            value="dhaka",
            label="Dhaka",
        )
        self.rajshahi = Division.objects.create(
            country=self.bangladesh,
            value="rajshahi",
            label="Rajshahi",
        )
        self.california = Division.objects.create(
            country=self.united_states,
            value="california",
            label="California",
        )
        self.muslim = self.make_choice(ReligionChoice, "Muslim")
        self.hindu = self.make_choice(ReligionChoice, "Hindu")
        self.sunny = self.make_choice(CasteChoice, "Sunni")
        self.sunny.religions.add(self.muslim)
        self.brahmin = self.make_choice(CasteChoice, "Brahmin")
        self.brahmin.religions.add(self.hindu)
        self.profession = self.make_choice(ProfessionChoice, "Engineer")
        self.others = self.make_choice(
            ProfessionChoice,
            "Others",
            requires_custom_answer=True,
        )
        self.inactive_profession = self.make_choice(
            ProfessionChoice,
            "Inactive",
            is_active=False,
        )
        self.make_choice(ProfileCreatedByChoice, "Myself")
        self.groom = self.make_choice(LookingForChoice, "Groom")
        self.bachelor = self.make_choice(EducationChoice, "Bachelor")
        self.marital_status = self.make_choice(MaritalStatusChoice, "Never Married")
        self.children = self.make_choice(ChildrenChoice, "No Children")
        self.residency = self.make_choice(ResidencyStatusChoice, "Citizen")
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
        AppConfiguration.objects.create(
            key="secret",
            value={"token": "private"},
            is_public=False,
        )

    @staticmethod
    def make_choice(model, label, **extra_fields):
        return model.objects.create(
            value=slugify(label),
            label=label,
            **extra_fields,
        )

    def test_choice_api_exposes_country_and_religion_dependencies(self):
        response = self.client.get("/api/choices/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        categories = {
            category["name"]: category for category in response.data["categories"]
        }
        self.assertIn("country", categories)
        self.assertIn("division", categories)
        self.assertIn("countries", response.data)
        self.assertIn("Bangladesh", response.data["countries"])
        self.assertEqual(
            response.data["country_divisions"]["Bangladesh"],
            ["Dhaka", "Rajshahi"],
        )
        self.assertIn(
            {
                "parent_category": "country",
                "parent_option_id": str(self.bangladesh.id),
                "child_category": "division",
                "child_option_id": str(self.dhaka.id),
                "sort_order": 0,
            },
            response.data["relationships"],
        )
        self.assertIn(
            {
                "parent_category": "religion",
                "parent_option_id": str(self.muslim.id),
                "child_category": "caste",
                "child_option_id": str(self.sunny.id),
                "sort_order": 0,
            },
            response.data["relationships"],
        )
        division_options = categories["division"]["options"]
        self.assertEqual(
            next(
                option["country"]["label"]
                for option in division_options
                if option["id"] == str(self.california.id)
            ),
            "United States",
        )
        self.assertNotIn("castes_by_religion", response.data)
        self.assertNotIn("secret", response.data["configurations"])

    def test_dependent_caste_endpoint_only_returns_selected_religions_communities(self):
        response = self.client.get(
            f"/api/choices/caste/{self.muslim.id}/children/"
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            [community["label"] for community in response.data["options"]],
            ["Sunni"],
        )

        hindu_communities = self.client.get(
            f"/api/choices/caste/{self.hindu.id}/children/"
        )
        self.assertEqual(
            [community["label"] for community in hindu_communities.data["options"]],
            ["Brahmin"],
        )

    def test_choice_cache_is_invalidated_when_religion_community_changes(self):
        first_response = self.client.get("/api/choices/")
        self.assertEqual(first_response.status_code, status.HTTP_200_OK)
        self.assertNotIn(
            {
                "parent_category": "religion",
                "parent_option_id": str(self.muslim.id),
                "child_category": "caste",
                "child_option_id": str(self.brahmin.id),
                "sort_order": 0,
            },
            first_response.data["relationships"],
        )

        self.brahmin.religions.add(self.muslim)
        second_response = self.client.get("/api/choices/")
        self.assertIn(
            {
                "parent_category": "religion",
                "parent_option_id": str(self.muslim.id),
                "child_category": "caste",
                "child_option_id": str(self.brahmin.id),
                "sort_order": 0,
            },
            second_response.data["relationships"],
        )

    def test_country_division_endpoint_only_returns_that_country(self):
        response = self.client.get(
            f"/api/choices/countries/{self.bangladesh.id}/divisions/"
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            [division["label"] for division in response.data["divisions"]],
            ["Dhaka", "Rajshahi"],
        )
        self.assertEqual(
            response.data["country"]["id"],
            str(self.bangladesh.id),
        )

        us_divisions = self.client.get(
            f"/api/choices/countries/{self.united_states.id}/divisions/"
        )
        self.assertEqual(
            [division["label"] for division in us_divisions.data["divisions"]],
            ["California"],
        )
        self.assertEqual(
            self.client.get(
                "/api/choices/countries/00000000-0000-0000-0000-000000000000/divisions/"
            ).status_code,
            status.HTTP_404_NOT_FOUND,
        )

    def test_category_detail_only_includes_active_options(self):
        response = self.client.get("/api/choices/profession/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        labels = [option["label"] for option in response.data["options"]]
        self.assertIn("Engineer", labels)
        self.assertIn("Others", labels)
        self.assertNotIn("Inactive", labels)
        self.assertTrue(
            next(
                option["requires_custom_answer"]
                for option in response.data["options"]
                if option["label"] == "Others"
            )
        )

    def test_country_cache_is_invalidated_when_divisions_change(self):
        first_response = self.client.get("/api/choices/country/")
        self.assertEqual(first_response.status_code, status.HTTP_200_OK)
        country_count = len(first_response.data["options"])

        self.make_choice(Country, "Canada")
        second_response = self.client.get("/api/choices/country/")
        self.assertEqual(len(second_response.data["options"]), country_count + 1)

    def test_public_configurations_hide_private_settings(self):
        response = self.client.get("/api/choices/configurations/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["age_range"], {"min": 18, "max": 65})
        self.assertNotIn("secret", response.data)
        self.assertEqual(
            self.client.get("/api/choices/configurations/secret/").status_code,
            status.HTTP_404_NOT_FOUND,
        )

    def test_invalid_category_returns_not_found(self):
        self.assertEqual(
            self.client.get("/api/choices/not-a-category/").status_code,
            status.HTTP_404_NOT_FOUND,
        )

    def test_system_choices_cannot_be_deleted_and_values_are_unique(self):
        system_choice = self.make_choice(
            ProfessionChoice,
            "Legacy",
            is_system=True,
        )
        with self.assertRaises(ValidationError):
            system_choice.delete()
        self.assertTrue(ProfessionChoice.objects.filter(pk=system_choice.pk).exists())
        with self.assertRaises(ValidationError):
            ProfessionChoice.objects.create(value="engineer", label="Another Engineer")

    def test_country_admin_includes_divisions_and_choice_models_have_separate_admin(self):
        admin_user = User.objects.create_superuser(
            email="admin@example.com",
            password="SecureAdminPassword123!",
            profile_code="SG12345678",
        )

        login_page = self.client.get("/admin/login/")
        self.assertEqual(login_page.status_code, status.HTTP_200_OK)
        self.assertContains(login_page, "shahighotok-login.css")
        self.assertContains(login_page, 'src="/static/shahighotok_nav.svg"')
        self.assertContains(login_page, 'href="/static/admin/css/shahighotok-login.css"')

        self.client.force_login(admin_user)
        dashboard = self.client.get("/admin/")
        self.assertEqual(dashboard.status_code, status.HTTP_200_OK)
        self.assertContains(dashboard, "shahighotok-admin.css")
        self.assertContains(dashboard, 'src="/static/shahighotok_nav.svg"')

        country_form = self.client.get("/admin/choices/country/add/")
        self.assertEqual(country_form.status_code, status.HTTP_200_OK)
        self.assertContains(country_form, "Divisions")
        self.assertContains(country_form, "Add another Division")

        religion_form = self.client.get("/admin/choices/religionchoice/add/")
        self.assertEqual(religion_form.status_code, status.HTTP_200_OK)
        self.assertContains(religion_form, "Caste or community")

        profession_list = self.client.get("/admin/choices/professionchoice/")
        self.assertEqual(profession_list.status_code, status.HTTP_200_OK)
        self.assertContains(profession_list, "Profession")

    def test_profile_search_accepts_choice_values_and_hides_private_fields(self):
        profile = self.create_profile(date_of_birth=date(2000, 1, 1))

        by_value = self.client.get("/api/profiles/search/", {"religion": "muslim"})
        by_id = self.client.get(
            "/api/profiles/search/",
            {"religion": str(self.muslim.id)},
        )
        self.assertEqual(by_value.status_code, status.HTTP_200_OK)
        self.assertEqual(by_id.status_code, status.HTTP_200_OK)
        self.assertEqual(by_value.data["results"][0]["id"], profile.id)
        self.assertEqual(by_id.data["results"][0]["id"], profile.id)
        self.assertEqual(by_id.data["results"][0]["present_country"], "Bangladesh")
        self.assertNotIn("candidate_phone", by_id.data["results"][0])

        invalid = self.client.get("/api/profiles/search/", {"religion": "inactive"})
        self.assertEqual(invalid.status_code, status.HTTP_400_BAD_REQUEST)

    def test_profile_search_checks_country_division_and_age_filters(self):
        today = date.today()
        birth_year = today.year - 25
        birth_day = min(
            today.day,
            calendar.monthrange(birth_year, today.month)[1],
        )
        profile = self.create_profile(
            date_of_birth=date(birth_year, today.month, birth_day)
        )

        matching = self.client.get(
            "/api/profiles/search/",
            {
                "country": self.bangladesh.value,
                "division": self.dhaka.value,
                "min_age": "25",
                "max_age": "25",
            },
        )
        self.assertEqual(matching.status_code, status.HTTP_200_OK)
        self.assertEqual(matching.data["results"][0]["id"], profile.id)
        self.assertEqual(
            self.client.get(
                "/api/profiles/search/",
                {
                    "country": self.united_states.value,
                    "division": self.dhaka.value,
                },
            ).status_code,
            status.HTTP_400_BAD_REQUEST,
        )
        self.assertEqual(
            self.client.get(
                "/api/profiles/search/",
                {"min_age": "26", "max_age": "25"},
            ).status_code,
            status.HTTP_400_BAD_REQUEST,
        )
        self.assertEqual(
            self.client.get(
                "/api/profiles/search/",
                {"min_age": "not-a-number"},
            ).status_code,
            status.HTTP_400_BAD_REQUEST,
        )

    def create_profile(self, *, date_of_birth):
        user = User.objects.create_user(
            email="search@example.com",
            password="SecurePassword123!",
            profile_code="SG87654321",
        )
        return MatrimonyProfile.objects.create(
            user=user,
            profile_created_by=ProfileCreatedByChoice.objects.get(value="myself"),
            looking_for=self.groom,
            first_name="Search",
            last_name="Member",
            date_of_birth=date_of_birth,
            religion=self.muslim,
            caste=self.sunny,
            education=self.bachelor,
            profession=self.profession,
            marital_status=self.marital_status,
            have_children=self.children,
            present_country=self.bangladesh,
            present_division=self.dhaka,
            residency_status=self.residency,
            candidate_phone="+8801700000000",
            agreed_to_terms=True,
        )

    def test_profile_model_rejects_community_from_another_religion(self):
        profile = self.create_profile(date_of_birth=date(2000, 1, 1))
        profile.religion = self.hindu
        with self.assertRaises(ValidationError):
            profile.save()
