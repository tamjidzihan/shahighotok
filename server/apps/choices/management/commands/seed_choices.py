import json
from pathlib import Path

from django.core.exceptions import ValidationError as DjangoValidationError
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils.text import slugify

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
    ReligionCommunity,
    ReligionChoice,
    ResidencyStatusChoice,
)


CHOICE_SPECS = {
    "profile_created_by": ProfileCreatedByChoice,
    "looking_for": LookingForChoice,
    "religions": ReligionChoice,
    "marital_statuses": MaritalStatusChoice,
    "children_options": ChildrenChoice,
    "residency_statuses": ResidencyStatusChoice,
    "educations": EducationChoice,
    "professions": ProfessionChoice,
}


class Command(BaseCommand):
    help = "Seed dedicated choice models from docs/choices.json."

    def add_arguments(self, parser):
        parser.add_argument(
            "--dry-run",
            action="store_true",
            help="Show the changes that would be made without saving them.",
        )
        parser.add_argument(
            "--update-existing",
            action="store_true",
            help="Synchronize seeded labels/order and configuration values.",
        )

    def handle(self, *args, **options):
        data = self._load_seed_data()
        counts = {
            record_type: {"created": 0, "updated": 0, "unchanged": 0, "skipped": 0}
            for record_type in (
                "choices",
                "divisions",
                "relationships",
                "configurations",
            )
        }
        counts["relationships"]["removed"] = 0

        with transaction.atomic():
            self._sync_choices(data, counts, options["update_existing"])
            self._sync_religion_communities(
                data,
                counts,
                options["update_existing"],
            )
            self._sync_countries_and_divisions(
                data,
                counts,
                options["update_existing"],
            )
            self._sync_configurations(
                data,
                counts,
                options["update_existing"],
            )
            if options["dry_run"]:
                transaction.set_rollback(True)

        action = "Would change" if options["dry_run"] else "Completed"
        self.stdout.write(self.style.SUCCESS(f"{action} choice data synchronization:"))
        for record_type, result in counts.items():
            summary = ", ".join(f"{key}={value}" for key, value in result.items())
            self.stdout.write(f"  {record_type}: {summary}")
        if options["dry_run"]:
            self.stdout.write("Dry run: all database changes were rolled back.")

    def _load_seed_data(self):
        seed_path = Path(__file__).resolve().parents[5] / "docs" / "choices.json"
        try:
            with seed_path.open("r", encoding="utf-8") as seed_file:
                data = json.load(seed_file)
        except OSError as error:
            raise CommandError(f"Unable to read seed file {seed_path}: {error}") from error
        except json.JSONDecodeError as error:
            raise CommandError(f"Invalid JSON in {seed_path}: {error}") from error

        if not isinstance(data, dict):
            raise CommandError("The choices seed must be a JSON object.")
        required_lists = (*CHOICE_SPECS, "countries")
        for key in required_lists:
            values = data.get(key)
            if (
                not isinstance(values, list)
                or not values
                or not all(isinstance(value, str) and value.strip() for value in values)
            ):
                raise CommandError(f"'{key}' must be a non-empty list of strings.")
            if len({slugify(value) for value in values}) != len(values):
                raise CommandError(f"'{key}' contains duplicate stable choice values.")

        castes_by_religion = data.get("castes_by_religion")
        if not isinstance(castes_by_religion, dict) or not castes_by_religion:
            raise CommandError("'castes_by_religion' must map religions to caste labels.")
        religion_labels = {label.casefold() for label in data["religions"]}
        caste_labels = []
        for religion, labels in castes_by_religion.items():
            if (
                not isinstance(religion, str)
                or religion.casefold() not in religion_labels
                or not isinstance(labels, list)
                or not labels
                or not all(isinstance(label, str) and label.strip() for label in labels)
            ):
                raise CommandError(
                    "Each caste list must belong to a listed religion and contain labels."
                )
            if len({slugify(label) for label in labels}) != len(labels):
                raise CommandError(
                    f"'{religion}' contains duplicate stable caste values."
                )
            caste_labels.extend(labels)
        caste_labels = list(dict.fromkeys(caste_labels))
        if len({slugify(label) for label in caste_labels}) != len(caste_labels):
            raise CommandError("Caste labels must have unique stable choice values.")
        data["castes"] = caste_labels
        data["religion_caste_map"] = castes_by_religion

        divisions_by_country = data.get("divisions_by_country")
        if divisions_by_country is None:
            divisions = data.get("divisions_bd")
            if not isinstance(divisions, list):
                raise CommandError(
                    "'divisions_by_country' is required (or provide 'divisions_bd')."
                )
            divisions_by_country = {"Bangladesh": divisions}
        if not isinstance(divisions_by_country, dict):
            raise CommandError("'divisions_by_country' must be an object.")
        country_names = {country.casefold() for country in data["countries"]}
        for country, divisions in divisions_by_country.items():
            if (
                not isinstance(country, str)
                or country.casefold() not in country_names
                or not isinstance(divisions, list)
                or not divisions
                or not all(isinstance(value, str) and value.strip() for value in divisions)
            ):
                raise CommandError(
                    "Each division list must belong to a listed country and contain labels."
                )
            if len({slugify(value) for value in divisions}) != len(divisions):
                raise CommandError(
                    f"'{country}' contains duplicate stable division values."
                )
        data["divisions_by_country"] = divisions_by_country

        try:
            AppConfiguration(key="age_range", value=data["age_range"]).clean()
            AppConfiguration(key="custom_choice", value=data["custom_choice"]).clean()
        except (KeyError, DjangoValidationError) as error:
            raise CommandError(f"Invalid configuration in choices.json: {error}") from error
        return data

    @staticmethod
    def _record(counts, record_type, state):
        counts[record_type][state] += 1

    def _sync_model_choices(
        self,
        model,
        labels,
        counts,
        record_type,
        update_existing,
        custom_triggers,
        *,
        country=None,
    ):
        for sort_order, label in enumerate(labels):
            value = slugify(label) or label.strip().lower()
            lookup = {"value": value}
            if country is not None:
                lookup["country"] = country
            defaults = {
                "label": label,
                "is_active": True,
                "is_system": True,
                "requires_custom_answer": label.casefold() in custom_triggers,
                "sort_order": sort_order,
            }
            choice, created = model.objects.get_or_create(
                **lookup,
                defaults=defaults,
            )
            if created:
                self._record(counts, record_type, "created")
                continue
            if not update_existing:
                state = (
                    "skipped"
                    if any(getattr(choice, field) != value for field, value in defaults.items())
                    else "unchanged"
                )
                self._record(counts, record_type, state)
                continue

            changes = {
                field: value
                for field, value in defaults.items()
                if field != "is_active" and getattr(choice, field) != value
            }
            if changes:
                for field, value in changes.items():
                    setattr(choice, field, value)
                choice.save()
                self._record(counts, record_type, "updated")
            else:
                self._record(counts, record_type, "unchanged")

    def _sync_choices(self, data, counts, update_existing):
        custom_triggers = {
            trigger.strip().casefold()
            for trigger in data["custom_choice"].get("triggers", [])
        }
        for key, model in CHOICE_SPECS.items():
            self._sync_model_choices(
                model,
                data[key],
                counts,
                "choices",
                update_existing,
                custom_triggers,
            )
        self._sync_model_choices(
            CasteChoice,
            data["castes"],
            counts,
            "choices",
            update_existing,
            custom_triggers,
        )

    def _sync_religion_communities(self, data, counts, update_existing):
        desired_pairs = set()
        seeded_religion_values = {
            slugify(label) for label in data["religion_caste_map"]
        }
        seeded_caste_values = {slugify(label) for label in data["castes"]}
        for religion_label, community_labels in data["religion_caste_map"].items():
            religion = ReligionChoice.objects.get(value=slugify(religion_label))
            for community_label in community_labels:
                community = CasteChoice.objects.get(value=slugify(community_label))
                pair = (religion.id, community.id)
                desired_pairs.add(pair)
                _, created = ReligionCommunity.objects.get_or_create(
                    religion=religion,
                    community=community,
                )
                self._record(
                    counts,
                    "relationships",
                    "created" if created else "unchanged",
                )

        if not update_existing:
            return

        existing_seeded_links = ReligionCommunity.objects.filter(
            religion__value__in=seeded_religion_values,
            community__value__in=seeded_caste_values,
        )
        for link in existing_seeded_links.select_related("religion", "community"):
            if (link.religion.pk, link.community.pk) not in desired_pairs:
                link.delete()
                self._record(counts, "relationships", "removed")

    def _sync_countries_and_divisions(self, data, counts, update_existing):
        custom_triggers = {
            trigger.strip().casefold()
            for trigger in data["custom_choice"].get("triggers", [])
        }
        self._sync_model_choices(
            Country,
            data["countries"],
            counts,
            "choices",
            update_existing,
            custom_triggers,
        )
        for country_label, division_labels in data["divisions_by_country"].items():
            country = Country.objects.get(value=slugify(country_label))
            self._sync_model_choices(
                Division,
                division_labels,
                counts,
                "divisions",
                update_existing,
                custom_triggers,
                country=country,
            )

    def _sync_configurations(self, data, counts, update_existing):
        values = {
            "age_range": data["age_range"],
            "custom_choice": data["custom_choice"],
        }
        for key, value in values.items():
            configuration, created = AppConfiguration.objects.get_or_create(
                key=key,
                defaults={
                    "value": value,
                    "description": "Public configuration seeded from docs/choices.json.",
                    "is_public": True,
                },
            )
            if created:
                self._record(counts, "configurations", "created")
            elif update_existing and configuration.value != value:
                configuration.value = value
                configuration.save()
                self._record(counts, "configurations", "updated")
            else:
                state = (
                    "skipped" if configuration.value != value else "unchanged"
                )
                self._record(counts, "configurations", state)
