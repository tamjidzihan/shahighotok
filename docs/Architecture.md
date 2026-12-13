# Architecture.md

## 1. High-Level System Overview
This project uses a decoupled client-server architecture:
- **Frontend (`client/`):** Vite + React + TypeScript application using Tailwind CSS (`src/styles.css`), React Router DOM (`src/App.tsx`), TanStack Query (`@tanstack/react-query`), and Axios (`src/lib/api.ts`).
- **Backend (`server/`):** Django + Django REST Framework (DRF) + `djangorestframework-simplejwt` + signed/expiring email verification tokens + MySQL (or SQLite for local development).
- **Shared Contracts:** `docs/choices.json` seeds the initial choice taxonomy; runtime choices are stored in Django and managed in the admin. `docs/api-contract.md` documents the current backend API.

## 2. Detailed Repository Folder Structure
```text
matrimony-platform/
├── Architecture.md
├── Memory.md
├── PRD.md
├── Rules.md
├── Tasks.md
├── .gitignore
├── docs/
│   ├── choices.json                      # Single source of truth for dropdown & filter choices
│   └── api-contract.md                 # Endpoint & payload reference for the agent
├── server/
│   ├── .env.example
│   ├── manage.py
│   ├── requirements.txt
│   ├── config/
│   │   ├── __init__.py
│   │   ├── urls.py                     # Root API routes (/api/auth/, /api/choices/, /api/profiles/, etc.)
│   │   ├── wsgi.py
│   │   └── settings/
│   │       ├── __init__.py
│   │       ├── base.py                 # DRF, SimpleJWT, CORS, email backend, env vars
│   │       ├── dev.py                  # Local SQLite/MySQL + console email backend
│   │       └── prod.py                 # Hardened security, HTTPS, SMTP/transactional email
│   └── apps/
│       ├── accounts/
│       │   ├── __init__.py
│       │   ├── models.py               # Custom User (email, profile_code, is_email_verified)
│       │   ├── serializers.py          # Register, Login, Resend/Verify Email, User profile
│       │   ├── views.py                # JWT auth + email verification + /me/ endpoints
│       │   ├── tokens.py               # Signed verification token generator & verifier
│       │   ├── permissions.py          # IsEmailVerified permission class
│       │   ├── urls.py
│       │   └── tests.py
│       ├── choices/
│       │   ├── models.py               # Dedicated choice tables; Country → Division foreign key
│       │   ├── admin.py                # Per-choice management and Country division inline
│       │   ├── services.py             # Cached choice catalogs and public configuration
│       │   ├── validators.py            # Active choice validation
│       │   ├── views.py                # Public choice, country division & configuration APIs
│       │   └── management/commands/seed_choices.py
│       ├── profiles/
│       │   ├── __init__.py
│       │   ├── models.py               # MatrimonyProfile with dedicated choice-table foreign keys
│       │   ├── serializers.py          # Choice, Country → Division, custom-answer & age validation
│       │   ├── views.py                # Profile endpoints and paginated, privacy-safe search
│       │   ├── urls.py
│       │   └── tests.py
│       ├── packages/
│       │   ├── __init__.py
│       │   ├── models.py               # MembershipPackage & PackageInquiry models
│       │   ├── serializers.py
│       │   ├── views.py
│       │   └── urls.py
│       └── inquiries/
│           ├── __init__.py
│           ├── models.py               # Contact / Appointment / Quick-Tour inquiries
│           ├── serializers.py
│           ├── views.py
│           └── urls.py
└── client/                             # Existing Vite + React + TS frontend from client.zip
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── tsconfig.json
    ├── tsconfig.app.json
    ├── tsconfig.node.json
    ├── vite.config.ts
    ├── public/
    │   └── images/
    │       ├── hero-couple.jpg
    │       └── shahighotok_nav.svg
    └── src/
        ├── App.tsx
        ├── main.tsx
        ├── styles.css
        ├── vite-env.d.ts
        ├── components/
        │   ├── layout/
        │   │   ├── Breadcrumb.tsx
        │   │   ├── FloatingTools.tsx
        │      │   ├── Footer.tsx
        │   │   ├── Navbar.tsx
        │   │   ├── RouteMetadata.tsx
        │   │   └── SiteLayout.tsx
        │   └── ui/
        │       ├── Button.tsx
        │       ├── FormField.tsx
        │       └── Reveal.tsx
        ├── data/
        │   └── packages.ts
        ├── hooks/                      # React Query auth, choices, profile & search hooks
        ├── lib/
        │   └── api.ts                  # Axios instance + JWT bearer & refresh interceptor
        ├── pages/
        │   ├── ContactPage.tsx
        │   ├── HomePage.tsx
        │   ├── NotFound.tsx
        │   ├── PackagesPage.tsx
        │   ├── QuickTourPage.tsx
        │   ├── RegistrationPage.tsx
        │   └── VerifyEmailPage.tsx     # Handles email verification token link/status
        └── types/
            └── matrimony.ts            # Shared TypeScript interfaces & choice types


3. Authentication, JWT & Email Verification Flow
Registration (POST /api/auth/register/): Validates registration payload (including age >= 18 and agreed_to_terms), creates user (is_active=True, is_email_verified=False), generates unique profile_code, sends verification link/OTP via Django email backend, and returns initial tokens/user payload.

Email Verification (POST /api/auth/verify-email/ & POST /api/auth/resend-verification/): Validates signed token (uid + token) and marks is_email_verified=True.

JWT Auth (POST /api/auth/login/, POST /api/auth/token/refresh/, POST /api/auth/logout/): Uses djangorestframework-simplejwt (ACCESS_TOKEN_LIFETIME, REFRESH_TOKEN_LIFETIME, rotating refresh tokens, blacklisting on logout).

Client Transport (client/src/lib/api.ts): Attaches Authorization: Bearer <access> on requests and queues concurrent requests during 401 refresh retries before clearing tokens on refresh failure.

4. Data & API Contract Principles
REST endpoints under /api/.

`docs/choices.json` is loaded by the `seed_choices` management command. Admin-managed database records are authoritative at runtime and exposed via `/api/choices/`; active choices are cached briefly and cache-invalidated when changed.

The `/api/choices/` response includes options from dedicated models, Country → Division and Religion → Caste/Community dependencies, public configuration, and flat labels for simple dropdowns. Options marked `requires_custom_answer` trigger a manual text input. The backend accepts custom answers in `custom_choices`, keyed by profile field name, and stores them separately from the selected choice.

`docs/types.ts` describes shared request/response contracts, including the dynamic choice payload and `min_age` / `max_age` search parameters. Frontend API integration remains a separate task.

Sensitive PII (candidate_phone, guardian_phone) is never returned in public unauthenticated or unpermitted list responses.