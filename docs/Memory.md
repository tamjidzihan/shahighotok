## Project Decisions & Context
- **Domain:** Matrimonial web platform inspired by the structure, multi-step registration wizard, quick match search, packages, and support workflows of `bibahabd.com`, using original branding, assets, and data.
- **Frontend Stack:** React, TypeScript, Tailwind CSS, React Router DOM, TanStack Query (`@tanstack/react-query`), Axios, built with Vite.
- **Backend Stack:** Django, Django REST Framework (DRF), JWT (`djangorestframework-simplejwt`), email verification.
- **Starting Point:** Frontend files already exist in `client.zip` (`HomePage.tsx`, `RegistrationPage.tsx`, `PackagesPage.tsx`, `QuickTourPage.tsx`, `ContactPage.tsx`, `src/data/packages.ts`, `src/lib/api.ts`, layout/UI components, and `public/images/`).
- **Contract Files Added:** `docs/choices.json` (dropdown & filter taxonomy, age range `18..65`, `castes_by_religion`, `divisions_bd`, `residency_statuses`, `educations`, `professions`) and `client/src/types/matrimony.ts` (TypeScript types and payload interfaces).

## Verified Facts from Archive Manifest
- Archive `client.zip` contains 39 entries (~1.10 MB total uncompressed).
- Key large client modules present: `src/pages/RegistrationPage.tsx` (31,105 B), `src/pages/HomePage.tsx` (26,046 B), `src/pages/ContactPage.tsx` (18,281 B), `src/pages/QuickTourPage.tsx` (16,121 B), `src/pages/PackagesPage.tsx` (13,408 B).
- Image assets present: `public/images/hero-couple.jpg` (858,899 B), `public/images/shahighotok_nav.svg` (4,048 B).

## Open Items to Confirm by Reading Code
- Inspect `client/package.json` to confirm exact installed library versions and npm scripts.
- Inspect `client/src/App.tsx` and `client/src/lib/api.ts` to see existing route paths, Axios base URL, and interceptors.
- Inspect `client/src/pages/RegistrationPage.tsx` and `HomePage.tsx` to align existing form field names and dropdown options with `docs/choices.json` and `client/src/types/matrimony.ts`.
- Production database: MySQL. Decide the email provider (SMTP / transactional API).
- Dropdown choices are admin-managed at runtime. `docs/choices.json` supplies the initial taxonomy and custom-choice contract. `Other`/`Others` selections require manual text and use `custom_choices` for separate storage.