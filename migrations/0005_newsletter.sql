-- 0005_newsletter.sql — Newsletter mit eigenem Double-Opt-in, getrennt von der Warteliste.
-- NUR ALS DATEI VORBEREITET. Nicht gegen eine echte DB ausgeführt.
-- Idempotent (mehrfach ausführbar), kein BEGIN/COMMIT im File (der Migrator klammert selbst).
-- Unabhängig von waitlist: eigener Status, eigenes Bestätigungs-Token, eigenes Abmelde-Token.

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id                    TEXT PRIMARY KEY,
  email                 TEXT UNIQUE NOT NULL,
  status                TEXT NOT NULL DEFAULT 'pending',   -- 'pending' | 'confirmed' | 'unsubscribed'
  requested_at          TIMESTAMPTZ NOT NULL DEFAULT now(), -- Zeitpunkt der (letzten) Anmeldung
  consent_text_version  TEXT NOT NULL,                     -- Version des Hinweistexts am Formular
  consent_text          TEXT NOT NULL,                     -- Wortlaut, serverseitig gesetzt
  confirm_token_hash    TEXT,                              -- sha256(hex) des Bestätigungs-Tokens, NIE der Token selbst
  confirm_sent_at       TIMESTAMPTZ,
  confirm_expires_at    TIMESTAMPTZ,                       -- Ablauf des Bestätigungslinks (48 h)
  confirmed_at          TIMESTAMPTZ,
  unsub_token           TEXT NOT NULL,                     -- individuelles, zufälliges Abmelde-Token (256 bit), nötig für Links in späteren Mails
  unsubscribed_at       TIMESTAMPTZ,
  last_sent_at          TIMESTAMPTZ,                       -- letzter Versand der Bestätigungs-Mail
  send_count            INTEGER NOT NULL DEFAULT 0,        -- Versände im aktuellen 24-h-Fenster
  send_window_start     TIMESTAMPTZ,                       -- Beginn des 24-h-Fensters
  created_at            TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Sprache des Newsletters: 'de' (Default) oder 'en'. Auch für Tabellen, die ohne Spalte angelegt wurden.
ALTER TABLE newsletter_subscribers
  ADD COLUMN IF NOT EXISTS locale TEXT NOT NULL DEFAULT 'de';

DO $$ BEGIN
  ALTER TABLE newsletter_subscribers ADD CONSTRAINT newsletter_locale_valid CHECK (locale IN ('de', 'en'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE UNIQUE INDEX IF NOT EXISTS newsletter_subscribers_unsub_token_idx
  ON newsletter_subscribers (unsub_token);
CREATE INDEX IF NOT EXISTS newsletter_subscribers_confirm_hash_idx
  ON newsletter_subscribers (confirm_token_hash);

DO $$ BEGIN
  ALTER TABLE newsletter_subscribers ADD CONSTRAINT newsletter_status_valid
    CHECK (status IN ('pending', 'confirmed', 'unsubscribed'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE newsletter_subscribers ADD CONSTRAINT newsletter_send_count_nonneg CHECK (send_count >= 0);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- IP-Rate-Limit: nur ein Hash der IP (mit Server-Secret), nie die IP selbst. Alte Fenster werden opportunistisch gelöscht.
CREATE TABLE IF NOT EXISTS newsletter_rate_limits (
  ip_hash       TEXT NOT NULL,
  window_start  TIMESTAMPTZ NOT NULL,
  hits          INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (ip_hash, window_start)
);
