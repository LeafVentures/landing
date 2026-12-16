-- 0004_waitlist_doi_resend.sql — Double-Opt-in über Resend: Versand-Limits + Info-Mail-Status.
-- NUR ALS DATEI VORBEREITET. Nicht gegen eine echte DB ausgeführt.
-- Idempotent (mehrfach ausführbar), kein BEGIN/COMMIT im File.
-- Setzt 0003_waitlist_doi.sql voraus (doi_status, confirm_token_hash, confirm_expires_at, confirmed_at ...).

ALTER TABLE waitlist
  ADD COLUMN IF NOT EXISTS last_sent_at       TIMESTAMPTZ,            -- letzter Versand der Bestätigungs-Mail
  ADD COLUMN IF NOT EXISTS send_count         INTEGER NOT NULL DEFAULT 0, -- Versände im aktuellen 24-h-Fenster
  ADD COLUMN IF NOT EXISTS send_window_start  TIMESTAMPTZ,            -- Beginn des 24-h-Fensters
  ADD COLUMN IF NOT EXISTS notify_sent_at     TIMESTAMPTZ;            -- Info-Mail an das Team nach Bestätigung (NULL = nicht versendet)

-- Vorhandene pending-Einträge: letzten Versand aus 0003 übernehmen.
UPDATE waitlist
   SET last_sent_at = confirm_sent_at
 WHERE last_sent_at IS NULL AND confirm_sent_at IS NOT NULL;

DO $$ BEGIN
  ALTER TABLE waitlist ADD CONSTRAINT waitlist_send_count_nonneg CHECK (send_count >= 0);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Alt-Einträge: 0003 markiert sie als 'legacy'. Sie bleiben unbestätigt, es geht KEINE Mail automatisch raus.
