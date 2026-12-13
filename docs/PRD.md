# PRD.md — Product Requirements Document

## 1. Objective
Build a full-stack matrimonial web platform with a React + TypeScript + Tailwind + React Router DOM + React Query + Axios frontend (`client/`) and a Django DRF backend (`server/`) featuring JWT authentication and email verification.

## 2. Core User Roles
- **Visitor / Guest:** Can browse public landing sections, view packages, take a quick tour, submit contact/inquiry forms, run partner search previews, and start registration.
- **Registered Unverified User:** Has an account and JWT session, can view verification status/resend verification email, but is restricted from sensitive contact/messaging/full profile actions until `is_email_verified` is `true`.
- **Verified Member:** Has verified their email (`is_email_verified=True`) and can complete/edit their matrimonial profile, set partner preferences, search/filter profiles, and manage account settings.
- **Admin / Staff (Django Admin / DRF Staff):** Can manage reference choices, packages, inquiries, and user/profile verification statuses.

## 3. Key Features & Workflows
1. **Landing & Discovery (`HomePage`, `QuickTourPage`, `PackagesPage`, `ContactPage`):**
   - Hero section, trust metrics, 4-step process overview, featured profile previews, partner quick-search form (`looking_for`, `min_age`/`max_age` within the configured age range, `religion`, `country`/`division`), packages overview, and contact/consultation submission (`InquiryPayload`).
2. **Multi-Step Profile Registration (`RegistrationPage`):**
   - Captures `profile_created_by` (`Myself`, `Parent`, `Guardian`, `Relatives`, `Friend`, `Others`), `looking_for` (`Bride`/`Groom`), `first_name`, `last_name`, `date_of_birth` (age `18..65`), `religion`, `caste`, `education`, `profession`, `marital_status`, `have_children`, `present_country`, `present_division`, `present_district`, `present_state`, `present_city`, `residency_status`, `email`, `candidate_phone`, `guardian_phone`, `password`/`password_confirm`, and `agreed_to_terms`.
   - Country is selected before its Division, and Religion before Caste/Community; each dependent list is filtered by its selection.
   - Dropdown choices are loaded from the backend, with `docs/choices.json` providing the initial taxonomy and contracts.
   - Selecting an admin-configured choice marked `requires_custom_answer` reveals a required manual text input. The chosen field value and custom answer are submitted together; custom answers are stored separately and made available for future admin approval or taxonomy updates.
3. **Authentication & Email Verification:**
   - Sign up (`RegisterPayload` -> `RegisterResponse`), login by email or `profile_code` (`LoginPayload` -> `AuthTokens`), token refresh, logout, email verification (`VerifyEmailPayload`), resend verification email, and current user lookup (`/api/auth/me/` -> `UserAccount`).
4. **Profile Management & Search:**
   - Authenticated profile create/retrieve/update (`MatrimonyProfileDetail`), paginated partner search/filter (`PartnerSearchParams` -> `PaginatedResponse<MatrimonyProfileSummary>`), and React Query caching/error handling.

## 4. Non-Goals (Phase 1 MVP)
- Real-time WebSocket chat or native mobile apps.
- Live payment gateway settlement (packages catalog and inquiry/selection flow come first).
- Scraping or copying third-party copyrighted content or live user data.