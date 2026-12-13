# ShahiGhotok Backend

## Requirements

- Python 3.12+
- SQLite for local development
- MySQL for production

## Local setup

```powershell
cd server
python -m pip install -r requirements.txt
copy .env.example .env
python manage.py migrate
python manage.py seed_choices --dry-run
python manage.py seed_choices
python manage.py runserver
```

The development API is available at `http://127.0.0.1:8000/api/`.

## Main endpoints

- `POST /api/auth/register/`
- `POST /api/auth/login/`
- `POST /api/auth/token/refresh/`
- `POST /api/auth/logout/`
- `GET /api/auth/me/`
- `POST /api/auth/verify-email/`
- `POST /api/auth/resend-verification/`
- `GET /api/choices/`
- `GET /api/choices/{category_name}/`
- `GET /api/choices/countries/{country_id}/divisions/`
- `GET /api/choices/configurations/`
- `GET/POST/PATCH /api/profile/`
- `GET /api/profiles/search/`

Runtime dropdown data is managed in Django admin. `docs/choices.json` provides
initial data for the idempotent `seed_choices` command; it is not queried at
request time. See [`docs/api-contract.md`](../docs/api-contract.md) for
response shapes, custom-answer behavior, and search filters.

## Django administration

Open `http://127.0.0.1:8000/admin/`.

Create a local administrator:

```powershell
python manage.py createsuperuser
```

The customized admin provides:

- Branded dashboard using the shared ShahiGhotok logo and Lora/Poppins fonts
- Member verification and activation actions
- Dedicated admin-managed choice lists, country divisions, and configuration
- Pending custom-answer review and approve/reject actions
- Matrimony profile search, filters, and date navigation

## Validation

```powershell
python manage.py check
python manage.py makemigrations --check --dry-run
python manage.py test
```

The project-app migrations were reset to fresh initial migrations for local
development. Do not apply this baseline to an existing shared or production
database that has the previous migration history; that database needs a
separate migration and data-retention plan.
