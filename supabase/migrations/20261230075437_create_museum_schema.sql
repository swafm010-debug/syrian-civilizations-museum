/*
# Create Syrian Virtual Museum content schema

1. Short title
   Create the core content tables for the Syrian Civilizations Virtual Museum,
   mirroring the bilingual (Arabic/English) collections the app already serves
   from local JSON files.

2. Plain-English explanation
   This migration builds the database backbone of the museum: one table per
   content collection (halls, artifacts, sources, figures, team roles),
   plus lightweight usage-tracking tables. All visitor-facing text is stored
   as a bilingual JSON pair ({ar, en}) so either language renders without
   extra joins.

   The app has no sign-in screen, so every table is intentionally
   public-readable (single-tenant, shared content). Writes are limited to
   quiz results and visit counters.

3. New tables
   - `halls`     – the seven civilization halls (Ebla, Ugarit, Mari, ...)
                   with full curatorial content as JSONB.
   - `artifacts` – documented artifact/corpus records belonging to a hall.
   - `sources`   – academic/heritage sources cited by halls and artifacts
                   (named `sources` because `references` is a reserved SQL word).
   - `figures`   – planned historical guide "characters" per hall.
   - `team_roles` – project team roles and responsibilities.
   - `hall_visits` – per-hall visit counters (one row per hall).
   - `quiz_attempts` – anonymized quiz results per hall (no personal data).

4. Modified tables
   - None (this is the first migration; the database was empty).

5. Security
   - Row Level Security is ENABLED on every table.
   - Content tables: public read (anon + authenticated), NO public writes —
     museum content is curated, not user-generated.
   - `hall_visits`: no direct writes — increments go through a safe
     SECURITY DEFINER function added in a follow-up migration.
   - `quiz_attempts`: public INSERT only (no read, no update, no delete) so
     visitors can record results but never read or tamper with others'.
   - Explicit GRANTs match exactly those privileges; nothing is "FOR ALL".

6. Important notes
   - Foreign keys: artifacts, figures, sources, hall_visits, quiz_attempts
     all point at `halls` (CASCADE on hall deletion, SET NULL for sources).
   - `jsonb` is used for every localized field to match the app's
     LocalizedText shape ({ar, en}).
   - Deterministic text primary keys (e.g. 'ebla', 'art-ebla-01') keep data
     stable and match the existing JSON ids.
   - Idempotent: IF NOT EXISTS / DROP POLICY IF EXISTS throughout.
*/

-- ── Halls ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS halls (
  id           text PRIMARY KEY,
  chapter_number text NOT NULL,
  title        jsonb NOT NULL,
  subtitle     jsonb NOT NULL,
  short_description jsonb NOT NULL,
  introduction jsonb NOT NULL,
  region_label jsonb NOT NULL,
  period_card  jsonb NOT NULL,
  image_key    text NOT NULL,
  map_coords   jsonb NOT NULL,
  model_slot   jsonb,
  media_slot   jsonb,
  curatorial_themes jsonb NOT NULL DEFAULT '[]'::jsonb,
  related_halls jsonb NOT NULL DEFAULT '[]'::jsonb,
  site_photos  jsonb,
  documented_content jsonb,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

-- ── Artifacts ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS artifacts (
  id             text PRIMARY KEY,
  hall_id        text NOT NULL REFERENCES halls(id) ON DELETE CASCADE,
  accession_code text NOT NULL,
  title          jsonb NOT NULL,
  category       jsonb NOT NULL,
  material_note  jsonb NOT NULL,
  function_note  jsonb,
  dimensions_note jsonb NOT NULL,
  findspot_note  jsonb,
  date_note      jsonb,
  provenance_note jsonb NOT NULL,
  description    jsonb NOT NULL,
  image_key      text,
  photo          jsonb,
  illustration_type text,
  image_attribution jsonb,
  original_photo_source jsonb,
  is_conceptual_image boolean NOT NULL DEFAULT false,
  reference_ids  jsonb NOT NULL DEFAULT '[]'::jsonb,
  record_kind    text NOT NULL DEFAULT 'artifact',
  status         text NOT NULL DEFAULT 'documented',
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT artifacts_status_check CHECK (status IN ('planned','documented'))
);

CREATE INDEX IF NOT EXISTS idx_artifacts_hall ON artifacts(hall_id);

-- ── Sources (bibliographic references) ───────────────────────────────────
CREATE TABLE IF NOT EXISTS sources (
  id                 text PRIMARY KEY,
  hall_id            text REFERENCES halls(id) ON DELETE SET NULL,
  category           text NOT NULL,
  title              jsonb NOT NULL,
  author_or_institution jsonb NOT NULL,
  author_note        jsonb NOT NULL,
  source_type        jsonb NOT NULL,
  verification_note  jsonb NOT NULL,
  url                text,
  url_status_note    jsonb,
  year_note          jsonb,
  created_at         timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_sources_hall ON sources(hall_id);

-- ── Figures (planned guide characters) ───────────────────────────────────
CREATE TABLE IF NOT EXISTS figures (
  id                  text PRIMARY KEY,
  hall_id             text NOT NULL REFERENCES halls(id) ON DELETE CASCADE,
  role_title          jsonb NOT NULL,
  era_context         jsonb NOT NULL,
  narrative_focus     jsonb NOT NULL,
  implementation_stage jsonb NOT NULL,
  created_at          timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_figures_hall ON figures(hall_id);

-- ── Team roles ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS team_roles (
  id                text PRIMARY KEY,
  role              jsonb NOT NULL,
  responsibility    jsonb NOT NULL,
  member_placeholder jsonb NOT NULL,
  sort_order        integer NOT NULL DEFAULT 0,
  created_at        timestamptz NOT NULL DEFAULT now()
);

-- ── Visit counters (written only via RPC) ────────────────────────────────
CREATE TABLE IF NOT EXISTS hall_visits (
  hall_id    text PRIMARY KEY REFERENCES halls(id) ON DELETE CASCADE,
  visit_count bigint NOT NULL DEFAULT 0,
  last_visited_at timestamptz NOT NULL DEFAULT now()
);

-- ── Quiz attempts (anonymous, insert-only) ───────────────────────────────
CREATE TABLE IF NOT EXISTS quiz_attempts (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  hall_id     text NOT NULL REFERENCES halls(id) ON DELETE CASCADE,
  score       integer NOT NULL CHECK (score >= 0),
  total       integer NOT NULL CHECK (total > 0),
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_hall ON quiz_attempts(hall_id);

-- ── Row Level Security ───────────────────────────────────────────────────
ALTER TABLE halls         ENABLE ROW LEVEL SECURITY;
ALTER TABLE artifacts     ENABLE ROW LEVEL SECURITY;
ALTER TABLE sources       ENABLE ROW LEVEL SECURITY;
ALTER TABLE figures       ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_roles    ENABLE ROW LEVEL SECURITY;
ALTER TABLE hall_visits   ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_attempts ENABLE ROW LEVEL SECURITY;

-- Content tables: intentionally public museum content, readable by everyone.
-- (No sign-in exists in this app; content writes happen via the service role
-- only, never through the public Data API.)

DROP POLICY IF EXISTS "Public can read halls" ON halls;
CREATE POLICY "Public can read halls"
ON halls FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read artifacts" ON artifacts;
CREATE POLICY "Public can read artifacts"
ON artifacts FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read sources" ON sources;
CREATE POLICY "Public can read sources"
ON sources FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read figures" ON figures;
CREATE POLICY "Public can read figures"
ON figures FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read team roles" ON team_roles;
CREATE POLICY "Public can read team roles"
ON team_roles FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read hall visits" ON hall_visits;
CREATE POLICY "Public can read hall visits"
ON hall_visits FOR SELECT TO anon, authenticated USING (true);

-- quiz_attempts: visitors may add their result but cannot read or alter rows.
DROP POLICY IF EXISTS "Anyone can record a quiz attempt" ON quiz_attempts;
CREATE POLICY "Anyone can record a quiz attempt"
ON quiz_attempts FOR INSERT TO anon, authenticated WITH CHECK (true);

-- ── Grants (least privilege; RLS still applies on top) ───────────────────
GRANT SELECT ON halls, artifacts, sources, figures, team_roles, hall_visits TO anon, authenticated;
GRANT INSERT ON quiz_attempts TO anon, authenticated;
GRANT USAGE ON SEQUENCE quiz_attempts_id_seq TO anon, authenticated;