# Rules.md — Engineering & Agent Rules

## 1. Workflow & Scope Rules
- Read `Architecture.md`, `Memory.md`, `PRD.md`, `Rules.md`, `Tasks.md`, `docs/choices.json`, and `docs/types.ts` before starting a task.
- Follow the repository folder structure defined in `Architecture.md`.
- Work strictly one task/slice at a time. Do not refactor unrelated files or invent endpoints not agreed in the contract.
- Whenever referencing an existing file in `client/`, read the actual file first rather than assuming its internals.

## 2. Backend (Django DRF) Rules
- Keep views thin; put business logic, token generation/validation, and profile/search queries in serializers, service modules, or model managers.
- Validate dropdown values against active backend/admin-managed choices and enforce the public `age_range` configuration, require `agreed_to_terms=True` on registration, normalize emails, and generate unique `profile_code` values.
- Load dropdown choices from the backend/admin configuration. Keep `docs/choices.json` as initial seed data, not the runtime source of truth.
- When a dropdown choice is `Other` or `Others`, require a manual answer in both frontend and backend. Submit custom answers through `custom_choices` keyed by dropdown field name; do not silently discard or merge them into approved taxonomy choices.
- Configure `CORS_ALLOWED_ORIGINS` explicitly from environment variables (never use `*` with credentials).
- Never expose private contact numbers (`candidate_phone`, `guardian_phone`) or unmasked private data in public unauthenticated or unpermitted list responses.
- Keep secrets (`SECRET_KEY`, JWT signing key, DB password, email credentials) in `.env`—never committed to Git.

## 3. Frontend (React + TS + Tailwind + Router + React Query + Axios) Rules
- Use strict TypeScript types aligned with `docs/types.ts`; avoid `any` unless narrowly justified at an external boundary.
- Use Axios (`client/src/lib/api.ts`) for all API calls and TanStack Query (`useQuery`, `useMutation`) for server state, caching, loading, and error states.
- Synchronize dropdown options and validation with the choices API and `docs/types.ts`.
- Never store sensitive secrets in code; store auth tokens consistently and handle expired/invalid sessions gracefully.

## 4. Verification Before Marking Any Task Done
- Backend: `python manage.py check` and `python manage.py makemigrations --check --dry-run` and `python manage.py test`.
- Frontend: `npx tsc --noEmit` and `npm run build`.