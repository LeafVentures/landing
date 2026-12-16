/**
 * Double-Opt-in-Logik der Warteliste, unabhängig von TanStack (testbar).
 *
 * 1. Eintragen: Adresse validieren. Ohne zustellfähigen Mail-Adapter: Abbruch, nichts speichern.
 *    Neu: Zeile 'pending' mit Token-Hash (nie der Token selbst) und 48 h Ablauf, Bestätigungs-Mail.
 *    Duplikat unbestätigt (pending oder legacy): keine neue Zeile, Mail erneut senden, aber
 *    höchstens 1x pro 10 Minuten und höchstens MAX_SENDS_PER_DAY pro 24 h je Adresse.
 *    Duplikat bestätigt: nichts senden.
 *    Antwort nach außen ist in allen diesen Fällen gleich ("pending") — keine Enumeration.
 * 2. Bestätigen: per POST-Klick auf /bestaetigen (scanner-sicher). Hash-Vergleich + Ablauf.
 *    Danach Info-Mail an das Team; deren Fehler ändert nichts an der Bestätigung.
 */
import { createHash, randomBytes } from "node:crypto";
import type { Sql } from "./db";
import type { ConfirmationMailer } from "./mail";
import {
  CONFIRM_VALID_HOURS,
  CONSENT_TEXT,
  CONSENT_VERSION,
  EMAIL_MAX_LENGTH,
} from "./waitlist-consent";

export type SignupResult = "pending" | "invalid" | "mail_unavailable" | "error";
export type ConfirmResult = "confirmed" | "already" | "invalid";

/** Höchstens ein erneuter Versand pro Adresse in diesem Zeitraum. */
export const RESEND_MIN_INTERVAL_MINUTES = 10;
/** Höchstens so viele Bestätigungs-Mails pro Adresse in 24 h. [Vorschlag] */
export const MAX_SENDS_PER_DAY = 5;

export function normalizeEmail(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const e = input.trim().toLowerCase();
  if (e.length > EMAIL_MAX_LENGTH) return null;
  if (/[\r\n]/.test(e)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return null;
  return e;
}

export function newToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

export function isPlausibleToken(t: unknown): t is string {
  return typeof t === "string" && /^[A-Za-z0-9_-]{43}$/.test(t);
}

interface Row {
  id: string;
  doi_status: string;
}

export async function signup(
  deps: { sql: Sql; mailer: ConfirmationMailer; siteUrl: string; now?: () => Date },
  rawEmail: unknown,
): Promise<SignupResult> {
  const email = normalizeEmail(rawEmail);
  if (!email) return "invalid";
  if (!deps.mailer.delivers) return "mail_unavailable";

  const { sql } = deps;
  const now = deps.now?.() ?? new Date();
  const nowIso = now.toISOString();
  const expiresIso = new Date(now.getTime() + CONFIRM_VALID_HOURS * 3600_000).toISOString();
  const token = newToken();
  const hash = hashToken(token);

  const existing = (
    await sql<Row>`select id, doi_status from waitlist where lower(email) = ${email}`
  )[0];

  let id: string;
  let claimed = false;

  if (!existing) {
    id = crypto.randomUUID();
    const inserted = await sql<{ id: string }>`
      insert into waitlist (id, email, doi_status, requested_at, consent_text_version, consent_text,
                            consent_at, confirm_token_hash, confirm_sent_at, confirm_expires_at,
                            last_sent_at, send_count, send_window_start)
      values (${id}, ${email}, 'pending', ${nowIso}, ${CONSENT_VERSION}, ${CONSENT_TEXT},
              ${nowIso}, ${hash}, ${nowIso}, ${expiresIso},
              ${nowIso}, 1, ${nowIso})
      on conflict (email) do nothing
      returning id`;
    claimed = inserted.length === 1;
    if (!claimed) return "pending"; // paralleler Eintrag derselben Adresse: nichts weiter tun
  } else {
    id = existing.id;
    if (existing.doi_status === "confirmed") return "pending"; // nichts senden

    // Unbestätigt (pending oder legacy): Versand nur, wenn das Limit es erlaubt. Atomar.
    const updated = await sql<{ id: string }>`
      update waitlist
         set doi_status = 'pending',
             confirm_token_hash = ${hash},
             confirm_sent_at = ${nowIso},
             confirm_expires_at = ${expiresIso},
             last_sent_at = ${nowIso},
             send_count = case
               when send_window_start is null
                 or send_window_start < ${nowIso}::timestamptz - interval '24 hours' then 1
               else send_count + 1 end,
             send_window_start = case
               when send_window_start is null
                 or send_window_start < ${nowIso}::timestamptz - interval '24 hours' then ${nowIso}::timestamptz
               else send_window_start end,
             consent_text_version = coalesce(consent_text_version, ${CONSENT_VERSION}),
             consent_text = coalesce(consent_text, ${CONSENT_TEXT}),
             consent_at = coalesce(consent_at, ${nowIso}::timestamptz),
             requested_at = coalesce(requested_at, ${nowIso}::timestamptz)
       where id = ${id}
         and doi_status in ('pending', 'legacy')
         and (last_sent_at is null
              or last_sent_at <= ${nowIso}::timestamptz - make_interval(mins => ${RESEND_MIN_INTERVAL_MINUTES}))
         and (send_window_start is null
              or send_window_start < ${nowIso}::timestamptz - interval '24 hours'
              or send_count < ${MAX_SENDS_PER_DAY})
      returning id`;
    if (updated.length !== 1) return "pending"; // Limit erreicht: keine Mail, gleiche Antwort
    claimed = true;
  }

  const confirmUrl = `${deps.siteUrl.replace(/\/+$/, "")}/bestaetigen?t=${token}`;
  let delivered = false;
  try {
    delivered = (
      await deps.mailer.sendConfirmationMail({
        to: email,
        confirmUrl,
        requestedAt: now,
        expiresAt: new Date(expiresIso),
      })
    ).delivered;
  } catch {
    delivered = false;
  }

  if (!delivered) {
    if (!existing) {
      await sql`delete from waitlist where id = ${id} and doi_status = 'pending' and confirm_token_hash = ${hash}`;
      return "error";
    }
    // Erneuter Versand gescheitert: alten Token nicht wiederherstellen (unbekannt), aber Zähler zurücknehmen.
    await sql`update waitlist
                 set send_count = greatest(send_count - 1, 0)
               where id = ${id} and confirm_token_hash = ${hash}`;
    return "pending"; // gleiche Antwort wie sonst; der alte Link bleibt ungültig, Nutzer kann später neu anfordern
  }
  void claimed;
  return "pending";
}

export async function confirm(
  sql: Sql,
  token: unknown,
  mailer?: ConfirmationMailer,
): Promise<ConfirmResult> {
  if (!isPlausibleToken(token)) return "invalid";
  const hash = hashToken(token);
  const done = await sql<{ id: string; email: string; confirmed_at: string | Date }>`
    update waitlist
       set doi_status = 'confirmed', confirmed_at = now()
     where confirm_token_hash = ${hash}
       and doi_status = 'pending'
       and confirm_expires_at > now()
    returning id, email, confirmed_at`;

  if (done.length === 1) {
    const row = done[0];
    // Info-Mail an das Team. Fehler dürfen die Bestätigung nicht brechen.
    try {
      if (mailer?.sendSignupNotification) {
        const res = await mailer.sendSignupNotification({
          email: row.email,
          confirmedAt: new Date(row.confirmed_at),
        });
        if (res.delivered) {
          await sql`update waitlist set notify_sent_at = now() where id = ${row.id}`;
        } else {
          console.error("[waitlist] team notification not delivered");
        }
      }
    } catch (err) {
      console.error(
        "[waitlist] team notification failed:",
        err instanceof Error ? err.name : "unknown",
      );
    }
    return "confirmed";
  }

  const known = await sql<{ id: string }>`
    select id from waitlist where confirm_token_hash = ${hash} and doi_status = 'confirmed'`;
  return known.length === 1 ? "already" : "invalid";
}
