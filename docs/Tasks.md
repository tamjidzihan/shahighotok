# Tasks.md — Implementation Checklist

## Phase 0: Audit, Contracts & Folder Setup
- [ ] **T0.1** Inspect `client/`, place `docs/choices.json` and `docs/types.ts` in their target paths, and inspect `client/package.json`, `client/src/App.tsx`, `client/src/lib/api.ts`, and `client/src/styles.css`.
- [ ] **T0.2** Inspect `client/src/pages/RegistrationPage.tsx`, `client/src/pages/HomePage.tsx`, `client/src/data/packages.ts`, and `client/src/pages/ContactPage.tsx` to map existing form fields, routes, and mock data against `docs/choices.json` and `client/src/types/matrimony.ts`.
- [ ] **T0.3** Initialize `backend/` with the structure in `Architecture.md` (`config/settings/base.py`, `dev.py`, `prod.py`, `apps/accounts`, `apps/profiles`, `apps/packages`, `apps/inquiries`), `requirements.txt`, and `.env.example` files for both `backend/` and `client/`.

## Phase 1: Auth, JWT & Email Verification
- [ ] **T1.1** Create custom `User` model (`email`, `profile_code`, `is_email_verified`, timestamps) in `backend/apps/accounts/models.py` and configure `SIMPLE_JWT` (access/refresh lifetimes, rotation, blacklisting).
- [ ] **T1.2** Implement `tokens.py`, `permissions.py` (`IsEmailVerified`), `serializers.py`, `views.py`, and `urls.py` for register, login (`email` or `profile_code`), token refresh, logout, `/api/auth/me/`, send/resend verification email, and `verify-email`.
- [ ] **T1.3** Implement `client/src/lib/api.ts` (JWT header + 401 refresh queue), React Query auth hooks in `client/src/hooks/`, `client/src/pages/VerifyEmailPage.tsx`, and route/verification guards.

## Phase 2: Matrimonial Profile & Reference Choices
- [ ] **T2.1** Create `MatrimonyProfile` and `PartnerPreference` models in `backend/apps/profiles/models.py` and `/api/choices/` endpoint serving `docs/choices.json`.
- [ ] **T2.2** Implement profile create/retrieve/update DRF serializers, permissions, and views with `18..65` / `>= 18` DOB validation, dynamic `castes_by_religion` validation, and `agreed_to_terms` check.
- [ ] **T2.3** Connect `client/src/pages/RegistrationPage.tsx` (and profile edit/view flow) to `/api/choices/` and `/api/profile/` using React Query mutations and `client/src/types/matrimony.ts`.
  - Fetch runtime dropdown choices from the backend/admin configuration.
  - Render a required manual text input whenever a selected choice equals `Other` or `Others`.
  - Submit custom answers through `custom_choices` and validate/store them separately on the backend.

## Phase 3: Search, Packages, Inquiries & Hardening
- [ ] **T3.1** Implement paginated partner search/filter endpoint (`/api/profiles/search/`) in `backend/apps/profiles/filters.py` and `views.py` returning `PaginatedResponse<MatrimonyProfileSummary>` without leaking private phone numbers.
- [ ] **T3.2** Connect `client/src/pages/HomePage.tsx` search/featured sections, `client/src/pages/PackagesPage.tsx`, `client/src/pages/QuickTourPage.tsx`, and `client/src/pages/ContactPage.tsx` to DRF endpoints (`apps/packages` and `apps/inquiries`).
- [ ] **T3.3** Add unit/integration tests for auth, email verification, profile validation, and search filters, and run full backend + frontend build/type checks.