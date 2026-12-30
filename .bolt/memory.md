# Project memory

## Product intent & audience

- Bilingual (Arabic/English) museum web app: content covers halls, artifacts, sources (references), figures, and team roles.
- App loads all content live from Supabase (since 2026-12-30): `MuseumContentProvider` fetches halls/artifacts/sources/figures/team_roles once at startup and exposes lookup helpers; local JSON files remain in the repo as reference but are no longer imported by the app (`src/data/repository.ts` deleted).
- Visitors are anonymous/public — no sign-in or auth in the app.

## Brand personality & voice

- Not yet specified; museum/institutional tone implied, with bilingual presentation (Arabic/English) throughout.

## Visual design & UX direction

- No explicit design direction recorded yet beyond bilingual content display.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Database: Supabase, single-tenant schema mirroring the app's JSON content collections.
- Tables created and seeded: `halls` (7), `artifacts` (43), `sources` (58; renamed from `references` because it's a Postgres reserved word), `figures` (4), team roles (4), per-hall visit counter, anonymous quiz results.
- Data loading: local `.env` has URL + anon key but no service role key; content was seeded via a temporary edge function with server-side privileges, then removed. Avoid block comments in SQL migrations when functions are present (tooling quirk).
- Security posture (verified end-to-end): RLS enabled on all tables; public read on all content tables; public write only to quiz results (write-only for visitors, score limits enforced) and visit counter (server-side function validates input and increments). Quiz data not readable by visitors.
- Data source switch (done 2026-12-30): app reads live from Supabase via `MuseumContentProvider` + `src/lib/supabase.ts`; hall visits fire `record_hall_visit` RPC on first visit per session; quiz submissions insert into `quiz_attempts` when all hall questions are answered. Loading and error states handled by a `ContentGate` in App.
- Note: `npm install` initially failed on an esbuild/vite peer conflict; fixed by moving dev esbuild to ^0.28.

## Open questions & assumptions

- Assumption: content is read-mostly and edited via database directly (no admin UI yet).
- Not yet decided: when/how to switch the app's data source from JSON to Supabase; whether an admin/auth layer will be added later.