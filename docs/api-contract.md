# Backend API Contract

All endpoints are rooted at `/api/`. Choice and search endpoints are public;
profile and account endpoints require authentication unless stated otherwise.

## Runtime choices

### `GET /api/choices/`

Returns active options from dedicated database tables, Country → Division and
Religion → Caste/Community relationships, and public application configuration.
Each option type has its own model; there is no generic category or
choice-option table.

```json
{
  "categories": [
    {
      "name": "religion",
      "label": "Religion",
      "description": "",
      "is_required": true,
      "allow_custom": false,
      "custom_choice_config": {},
      "options": [
        {
          "id": "uuid",
          "value": "muslim",
          "label": "Muslim",
          "sort_order": 0,
          "requires_custom_answer": false
        }
      ]
    }
  ],
  "relationships": [
    {
      "parent_category": "country",
      "parent_option_id": "uuid",
      "child_category": "division",
      "child_option_id": "uuid",
      "sort_order": 0
    },
    {
      "parent_category": "religion",
      "parent_option_id": "uuid",
      "child_category": "caste",
      "child_option_id": "uuid",
      "sort_order": 0
    }
  ],
  "configurations": {
    "age_range": {"min": 18, "max": 65},
    "custom_choice": {
      "triggers": ["Other", "Others"],
      "field_suffix": "_custom",
      "label": "Please specify",
      "placeholder": "Enter your answer"
    }
  }
}
```

The response includes flat labels for simple dropdowns and a
`country_divisions` map for display compatibility. Filter Caste/Community
options by the selected Religion using the dependent-options endpoint below.
Admin-managed database records are authoritative. `docs/choices.json` is seed
data, not the runtime data store.

### `GET /api/choices/{category_name}/`

Returns the active category and active options using the same category shape.
Unknown or inactive categories return `404`.

### `GET /api/choices/{category_name}/{parent_option_id}/children/`

Returns active child options for a selected parent. For example,
`GET /api/choices/caste/{religion_id}/children/` returns only communities
associated with that religion. The same endpoint also supports divisions by
country.

```json
{
  "category": "caste",
  "parent_option_id": "religion-uuid",
  "options": [
    {
      "id": "uuid",
      "value": "sunni",
      "label": "Sunni",
      "sort_order": 0,
      "requires_custom_answer": false
    }
  ]
}
```

### `GET /api/choices/countries/{country_id}/divisions/`

Returns only active divisions belonging to the selected country:

```json
{
  "country": {"id": "uuid", "value": "bangladesh", "label": "Bangladesh"},
  "divisions": [
    {
      "id": "uuid",
      "value": "dhaka",
      "label": "Dhaka",
      "sort_order": 0,
      "requires_custom_answer": false,
      "country": {"id": "uuid", "value": "bangladesh", "label": "Bangladesh"}
    }
  ]
}
```

For compatibility, `GET /api/choices/division/{country_id}/children/` returns
the division list in the earlier dependent-options response shape.

### `GET /api/choices/configurations/` and `/api/choices/configurations/{key}/`

Return public configuration as a key/value object or a single `{ "key",
"value" }` object. Private or missing configurations return `404` from the
single-key endpoint.

## Registration and profile choices

`POST /api/auth/register/`, `POST /api/profile/`, and `PATCH /api/profile/`
accept the existing profile fields. Choice fields accept an active option UUID,
stable `value`, or display `label`; profile responses retain the existing
human-readable string fields for compatibility.

When an option has `requires_custom_answer: true`, include a non-empty manual
answer in `custom_choices`, keyed by the corresponding profile field:

```json
{
  "profession": "Others",
  "custom_choices": {"profession": "Community organizer"}
}
```

The server validates custom-answer eligibility and stores manual answers
separately from the selected option. `present_country` accepts an active
Country ID, value, or label. `present_division` accepts an active Division
belonging to that Country; when the country has active divisions, one is
required. `caste` must be associated with the submitted `religion`. Profile
creation also validates the configured age range and terms acceptance.

## Public profile search

### `GET /api/profiles/search/`

Supports these optional query parameters:

| Parameter | Meaning |
| --- | --- |
| `looking_for` | Active `looking_for` option UUID, value, or label |
| `religion` | Active `religion` option UUID, value, or label |
| `country` | Active `country` option UUID, value, or label |
| `division` | Active Division UUID, value, or label |
| `education` | Active `education` option UUID, value, or label |
| `profession` | Active `profession` option UUID, value, or label |
| `min_age` | Minimum age, inclusive; must be within public `age_range` |
| `max_age` | Maximum age, inclusive; must be within public `age_range` |
| `page` | Page number |

Responses use DRF's paginated shape. Public summaries do not expose phone
numbers. Unknown/inactive choice values, malformed ages, and invalid age
bounds return `400`.

## Initial data

After applying migrations, initialize the configured categories and options:

```powershell
python manage.py seed_choices --dry-run
python manage.py seed_choices
```

The command is idempotent and preserves admin-managed records by default.
`--update-existing` synchronizes seeded labels/order and public configuration
values.
