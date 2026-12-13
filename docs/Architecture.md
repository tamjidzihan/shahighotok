# Architecture.md

## 1. High-Level System Overview
This project uses a decoupled client-server architecture:
- **Frontend (`client/`):** Vite + React + TypeScript application using Tailwind CSS (`src/styles.css`), React Router DOM (`src/App.tsx`), TanStack Query (`@tanstack/react-query`), and Axios (`src/lib/api.ts`).
- **Backend (`backend/` — to be created):** Django + Django REST Framework (DRF) + `djangorestframework-simplejwt` + signed/expiring email verification tokens + MySQL (or SQLite for local development).
- **Shared Contracts:** `docs/choices.json` defines dropdown and filter taxonomies, while `client/src/types/matrimony.ts` defines TypeScript interfaces and choice union types.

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
├── backend/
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
│       ├── profiles/
│       │   ├── __init__.py
│       │   ├── models.py               # MatrimonyProfile & PartnerPreference models
│       │   ├── serializers.py          # Public summary vs. full/private serializers + 18+ check
│       │   ├── views.py                # /api/choices/, /api/profile/me/, /api/profiles/search/
│       │   ├── filters.py              # Age, religion, country, division, education, profession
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

docs/choices.json is loaded on the backend for serializer choice validation and exposed via /api/choices/ for frontend forms and filters.

The `/api/choices/` response includes admin-managed runtime choices plus the custom-choice contract. When a field choice equals `Other` or `Others`, the frontend renders a required manual text input. The backend accepts custom answers in `custom_choices`, keyed by dropdown field name, and stores them separately from approved taxonomy choices.

client/src/types/matrimony.ts mirrors API request/response shapes (AuthTokens, UserAccount, LoginPayload, RegisterPayload, RegisterResponse, VerifyEmailPayload, MatrimonyProfileSummary, MatrimonyProfileDetail, PartnerSearchParams, PaginatedResponse<T>, InquiryPayload).

Sensitive PII (candidate_phone, guardian_phone) is never returned in public unauthenticated or unpermitted list responses.