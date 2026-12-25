/**
 * Geschützter Newsletter-Massenversand (POST /api/newsletter/send), unabhängig von TanStack (testbar).
 *
 * - Auth: "Authorization: Bearer <NEWSLETTER_SEND_SECRET>", Vergleich über SHA-256-Digests mit
 *   timingSafeEqual (konstante Zeit, unabhängig von der Länge). Ohne Secret: 503 (fail closed).
 * - Empfänger: nur newsletter_subscribers mit status = 'confirmed' (Abgemeldete haben 'unsubscribed',
 *   Unbestätigte 'pending').
 * - Personalisierung pro Empfänger:
 *     {{UNSUBSCRIBE_URL}} -> Abmeldeseite  <base>/newsletter/abmelden?t=<token>&lang=<locale>
 *     UNSUB_TOKEN         -> rohes Abmelde-Token (Platzhalter im finalen Newsletter vom 23.12.2026,
 *                            steht dort in "...?t=UNSUB_TOKEN...")
 * - List-Unsubscribe-Header zeigt auf die One-Click-API <base>/api/newsletter/unsubscribe?t=<token>.
 * - Antworten und Logs enthalten nie Empfängeradressen.
 */
import { createHash, timingSafeEqual } from "node:crypto";
import type { Sql } from "./db";
import type { ConfirmationMailer } from "./mail";
import { newsletterListHeaders, nlLocale, nlSiteBase, type NewsletterLocale } from "./newsletter-core";

export const NEWSLETTER_SEND_DELAY_MS = 150;
export const UNSUBSCRIBE_URL_PLACEHOLDER = "{{UNSUBSCRIBE_URL}}";
export const UNSUBSCRIBE_TOKEN_PLACEHOLDER = "UNSUB_TOKEN";
const MAX_BODY_BYTES = 2_000_000;
const EDITION_KEY_RE = /^[A-Za-z0-9._:-]{1,100}$/;

export interface NewsletterEditionContent {
  subject: string;
  html: string;
  text?: string;
}

export interface NewsletterSendPayload {
  editionKey: string;
  de: NewsletterEditionContent;
  en: NewsletterEditionContent;
  dryRun: boolean;
}

export interface NewsletterSendDeps {
  getSql: () => Promise<Sql>;
  getMailer: () => ConfirmationMailer;
  env?: NodeJS.ProcessEnv;
  sleep?: (ms: number) => Promise<void>;
}

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

/** true, wenn der Header "Bearer <secret>" trägt. Konstantzeit-Vergleich der SHA-256-Digests. */
export function newsletterSendAuthorized(header: string | null, secret: string): boolean {
  const m = /^Bearer\s+(\S+)\s*$/i.exec(header ?? "");
  const presented = m ? m[1] : "";
  const equal = timingSafeEqual(sha256(presented), sha256(secret));
  return Boolean(m) && equal;
}

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

function parseContent(v: unknown): NewsletterEditionContent | null {
  if (!v || typeof v !== "object" || Array.isArray(v)) return null;
  const o = v as Record<string, unknown>;
  if (!isNonEmptyString(o.subject) || !isNonEmptyString(o.html)) return null;
  if (/[\r\n]/.test(o.subject)) return null;
  if (o.text !== undefined && typeof o.text !== "string") return null;
  const out: NewsletterEditionContent = { subject: o.subject.trim(), html: o.html };
  if (typeof o.text === "string" && o.text.trim()) out.text = o.text;
  return out;
}

export function parseNewsletterSendPayload(body: unknown): NewsletterSendPayload | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const o = body as Record<string, unknown>;
  if (typeof o.editionKey !== "string" || !EDITION_KEY_RE.test(o.editionKey.trim())) return null;
  const de = parseContent(o.de);
  const en = parseContent(o.en);
  if (!de || !en) return null;
  if (o.dryRun !== undefined && typeof o.dryRun !== "boolean") return null;
  return { editionKey: o.editionKey.trim(), de, en, dryRun: o.dryRun === true };
}

/** Abmeldeseite (sichtbarer Link im Footer), gleiche Form wie nlUrls().unsubUrl. */
export function newsletterUnsubscribePageUrl(base: string, token: string, locale: NewsletterLocale): string {
  return base + "/newsletter/abmelden?t=" + encodeURIComponent(token) + "&lang=" + locale;
}

/** One-Click-API (List-Unsubscribe-Header), gleiche Form wie nlUrls().unsubApiUrl. */
export function newsletterUnsubscribeApiUrl(base: string, token: string): string {
  return base + "/api/newsletter/unsubscribe?t=" + encodeURIComponent(token);
}

export function personalizeNewsletterContent(content: string, pageUrl: string, token: string): string {
  return content
    .split(UNSUBSCRIBE_URL_PLACEHOLDER)
    .join(pageUrl)
    .split(UNSUBSCRIBE_TOKEN_PLACEHOLDER)
    .join(encodeURIComponent(token));
}

/** Einfache Textfassung aus HTML, falls kein text mitgeschickt wurde. */
export function htmlToText(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(style|script|head)[\s\S]*?<\/\1>/gi, "")
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_m, href: string, label: string) => {
      const l = label.replace(/<[^>]+>/g, "").trim();
      return l && l !== href ? l + " (" + href + ")" : href;
    })
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li|tr|table)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&middot;/g, "·")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

interface SubscriberRow {
  email: string;
  locale: string;
  unsub_token: string;
}

export async function listConfirmedNewsletterSubscribers(sql: Sql): Promise<SubscriberRow[]> {
  return sql<SubscriberRow>`
    select email, locale, unsub_token
      from newsletter_subscribers
     where status = 'confirmed'
     order by confirmed_at nulls last, created_at`;
}

const defaultSleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export async function handleNewsletterSend(request: Request, deps: NewsletterSendDeps): Promise<Response> {
  const env = deps.env ?? process.env;
  if (request.method !== "POST") return json(405, { ok: false, error: "method_not_allowed" });

  const secret = env.NEWSLETTER_SEND_SECRET?.trim() || "";
  if (!secret) return json(503, { ok: false, error: "newsletter_send_not_configured" });
  if (!newsletterSendAuthorized(request.headers.get("authorization"), secret)) {
    return json(401, { ok: false, error: "unauthorized" });
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return json(400, { ok: false, error: "invalid_payload" });
  }
  if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "payload_too_large" });
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "invalid_json" });
  }
  const payload = parseNewsletterSendPayload(parsed);
  if (!payload) return json(400, { ok: false, error: "invalid_payload" });

  let rows: SubscriberRow[];
  try {
    rows = await listConfirmedNewsletterSubscribers(await deps.getSql());
  } catch (err) {
    console.error("[newsletter-send] db query failed:", err instanceof Error ? err.name : "unknown");
    return json(500, { ok: false, error: "database_error" });
  }

  const recipients = rows.filter((r) => typeof r.unsub_token === "string" && r.unsub_token.length > 0);
  const counts = {
    total: recipients.length,
    de: recipients.filter((r) => nlLocale(r.locale) !== "en").length,
    en: recipients.filter((r) => nlLocale(r.locale) === "en").length,
    sent: 0,
    failed: 0,
  };

  if (payload.dryRun) {
    return json(200, { ok: true, dryRun: true, editionKey: payload.editionKey, counts });
  }

  if (!env.RESEND_API_KEY?.trim()) {
    return json(503, { ok: false, error: "mail_not_configured" });
  }
  let mailer: ConfirmationMailer;
  try {
    mailer = deps.getMailer();
  } catch (err) {
    console.error("[newsletter-send] mailer config error:", err instanceof Error ? err.name : "unknown");
    return json(503, { ok: false, error: "mail_not_configured" });
  }
  if (!mailer.delivers || typeof mailer.sendMail !== "function") {
    return json(503, { ok: false, error: "mail_not_configured" });
  }

  const base = nlSiteBase(env.SITE_URL);
  const sleep = deps.sleep ?? defaultSleep;
  const errors: string[] = [];
  const addError = (msg: string) => {
    if (errors.length < 20 && !errors.includes(msg)) errors.push(msg);
  };

  for (let i = 0; i < recipients.length; i++) {
    const r = recipients[i];
    const locale = nlLocale(r.locale);
    const content = locale === "en" ? payload.en : payload.de;
    const pageUrl = newsletterUnsubscribePageUrl(base, r.unsub_token, locale);
    const apiUrl = newsletterUnsubscribeApiUrl(base, r.unsub_token);
    const html = personalizeNewsletterContent(content.html, pageUrl, r.unsub_token);
    const textSource = content.text ?? htmlToText(content.html);
    const text = personalizeNewsletterContent(textSource, pageUrl, r.unsub_token) || content.subject;
    try {
      const res = await mailer.sendMail({
        to: r.email,
        subject: content.subject,
        html,
        text,
        headers: newsletterListHeaders(apiUrl, locale),
      });
      if (res.delivered) counts.sent++;
      else {
        counts.failed++;
        addError("delivery_failed");
      }
    } catch (err) {
      counts.failed++;
      addError("send_exception:" + (err instanceof Error ? err.name : "unknown"));
    }
    if (i < recipients.length - 1) await sleep(NEWSLETTER_SEND_DELAY_MS);
  }

  if (rows.length !== recipients.length) addError("skipped_missing_unsubscribe_token");
  console.log(
    "[newsletter-send] edition=" + payload.editionKey + " total=" + counts.total +
      " sent=" + counts.sent + " failed=" + counts.failed,
  );
  return json(200, {
    ok: counts.failed === 0,
    dryRun: false,
    editionKey: payload.editionKey,
    counts,
    errors,
  });
}
