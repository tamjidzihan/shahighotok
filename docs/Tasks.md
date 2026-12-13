# Tasks.md — Implementation Checklist

## Phase 0: Audit, Contracts & Folder Setup
- [ ] **T0.1** Inspect `client/`, place `docs/choices.json` and `docs/types.ts` in their target paths, and inspect `client/package.json`, `client/src/App.tsx`, `client/src/lib/api.ts`, and `client/src/styles.css`.
- [ ] **T0.2** Inspect `client/src/pages/RegistrationPage.tsx`, `client/src/pages/HomePage.tsx`, `client/src/data/packages.ts`, and `client/src/pages/ContactPage.tsx` to map existing form fields, routes, and mock data against the choices API and `docs/types.ts`.
- [x] **T0.3** Initialize `server/` with the structure in `Architecture.md` (`config/settings/base.py`, `dev.py`, `prod.py`, `apps/accounts`, `apps/profiles`, `apps/packages`, `apps/inquiries`), `requirements.txt`, and `.env.example` files for both `server/` and `client/`.

## Phase 1: Auth, JWT & Email Verification
- [x] **T1.1** Create custom `User` model (`email`, `profile_code`, `is_email_verified`, timestamps) in `server/apps/accounts/models.py` and configure `SIMPLE_JWT` (access/refresh lifetimes, rotation, blacklisting).
- [x] **T1.2** Implement `tokens.py`, `permissions.py` (`IsEmailVerified`), `serializers.py`, `views.py`, and `urls.py` for register, login (`email` or `profile_code`), token refresh, logout, `/api/auth/me/`, send/resend verification email, and `verify-email`.
- [ ] **T1.3** Implement `client/src/lib/api.ts` (JWT header + 401 refresh queue), React Query auth hooks in `client/src/hooks/`, `client/src/pages/VerifyEmailPage.tsx`, and route/verification guards.

## Phase 2: Matrimonial Profile & Reference Choices
- [x] **T2.1a** Create dedicated database models for each choice, Country → Division foreign keys, admin management, public APIs, and an idempotent seed command.
- [ ] **T2.1b** Add the `PartnerPreference` model in `server/apps/profiles/models.py`.
- [x] **T2.2** Implement profile create/retrieve/update serializers and views with configured DOB validation, database-backed choice validation, Country → Division validation, custom-answer storage, and `agreed_to_terms` check.
- [ ] **T2.3** Connect `client/src/pages/RegistrationPage.tsx` (and profile edit/view flow) to `/api/choices/` and `/api/profile/` using React Query mutations and `docs/types.ts`.
  - Fetch runtime dropdown choices from the backend/admin configuration.
  - Render a required manual text input whenever a choice is marked `requires_custom_answer`.
  - Submit custom answers through `custom_choices` and validate/store them separately on the backend.

## Phase 3: Search, Packages, Inquiries & Hardening
- [x] **T3.1** Implement paginated partner search/filter endpoint (`/api/profiles/search/`) with database-backed choice and age filters, without leaking private phone numbers.
- [ ] **T3.2** Connect `client/src/pages/HomePage.tsx` search/featured sections, `client/src/pages/PackagesPage.tsx`, `client/src/pages/QuickTourPage.tsx`, and `client/src/pages/ContactPage.tsx` to DRF endpoints (`apps/packages` and `apps/inquiries`).
- [ ] **T3.3** Add remaining tests for email verification and broader profile flows; run full backend + frontend build/type checks after client integration.