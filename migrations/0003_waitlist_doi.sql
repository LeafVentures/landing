-- 0003_waitlist_doi.sql — Double-Opt-in für die Warteliste (nur lokal vorbereitet).
-- Idempotent (mehrfach ausführbar), kein BEGIN/COMMIT im File (der Migrator klammert selbst).
-- Baut auf 0002_waitlist.sql (id, email UNIQUE, created_at) auf.

CREATE TABLE IF NOT EXISTS waitlist (
  id         TEXT PRIMARY KEY,
  email      TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE waitlist
  ADD COLUMN IF NOT EXISTS doi_status           TEXT,          -- 'pending' | 'confirmed' | 'legacy'
  ADD COLUMN IF NOT EXISTS requested_at         TIMESTAMPTZ,   -- Zeitpunkt der (letzten) Eintragung
  ADD COLUMN IF NOT EXISTS consent_text_version TEXT,          -- Version des Hinweistexts am Formular
  ADD COLUMN IF NOT EXISTS consent_text         TEXT,          -- Wortlaut, serverseitig gesetzt
  ADD COLUMN IF NOT EXISTS consent_at           TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS confirm_token_hash   TEXT,          -- sha256(hex) des Tokens, NIE der Token selbst
  ADD COLUMN IF NOT EXISTS confirm_sent_at      TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS confirm_expires_at   TIMESTAMPTZ,   -- Ablauf des Bestätigungslinks
  ADD COLUMN IF NOT EXISTS confirmed_at         TIMESTAMPTZ;

-- Alt-Einträge (vor Double-Opt-in, Single-Opt-in) einmalig als 'legacy' markieren.
-- Nur beim ERSTEN Anwenden, damit ein späteres erneutes Ausführen keine offenen
-- 'pending'-Einträge umschreibt. Ob/wie Alt-Einträge nachbestätigt werden, ist offen.
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
     WHERE table_schema = current_schema() AND table_name = 'waitlist' AND column_name = 'doi_status'
       AND is_nullable = 'NO'
  ) THEN
    UPDATE waitlist SET doi_status = 'legacy' WHERE doi_status IS NULL;
    ALTER TABLE waitlist ALTER COLUMN doi_status SET DEFAULT 'pending';
    ALTER TABLE waitlist ALTER COLUMN doi_status SET NOT NULL;
  END IF;
END $$;

DO $$ BEGIN
  ALTER TABLE waitlist ADD CONSTRAINT waitlist_doi_status_check
    CHECK (doi_status IN ('pending', 'confirmed', 'legacy'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Bestätigt heißt: Bestätigungszeitpunkt vorhanden.
DO $$ BEGIN
  ALTER TABLE waitlist ADD CONSTRAINT waitlist_confirmed_has_time
    CHECK (doi_status <> 'confirmed' OR confirmed_at IS NOT NULL);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE UNIQUE INDEX IF NOT EXISTS waitlist_email_lower_key
  ON waitlist (lower(email));
CREATE UNIQUE INDEX IF NOT EXISTS waitlist_confirm_token_hash_key
  ON waitlist (confirm_token_hash) WHERE confirm_token_hash IS NOT NULL;
CREATE INDEX IF NOT EXISTS waitlist_pending_idx
  ON waitlist (requested_at) WHERE doi_status = 'pending';
