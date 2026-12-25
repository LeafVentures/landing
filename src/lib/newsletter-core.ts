/**
 * Newsletter Double-Opt-in, unabhängig von der Warteliste und von TanStack (testbar).
 *
 * - Eigene Tabelle newsletter_subscribers: eigener Status, eigenes Bestätigungs-Token,
 *   eigenes Abmelde-Token. Warteliste und Newsletter lassen sich unabhängig bestätigen/abmelden.
 * - Bestätigungs-Token nur als sha256-Hash gespeichert, 48 h gültig.
 * - Abmelde-Token: individuell, zufällig (256 bit), im Klartext gespeichert, weil es in JEDER
 *   späteren Newsletter-Mail erneut als Link gebraucht wird (ein Hash wäre nicht rekonstruierbar).
 *   Es erlaubt nur die Abmeldung, keinen Zugriff auf Daten.
 * - Antworten nach außen sind neutral ("pending") — keine Enumeration.
 */
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { Sql } from "./db";
import type { ConfirmationMailer } from "./mail";
import { CONFIRM_VALID_HOURS, EMAIL_MAX_LENGTH } from "./waitlist-consent";
import { NEWSLETTER_CONSENT_VERSION, newsletterConsentText } from "./newsletter-consent";

export type NewsletterSignupResult = "pending" | "invalid" | "mail_unavailable" | "error";
export type NewsletterConfirmResult = "confirmed" | "already" | "invalid";
export type NewsletterUnsubResult = "unsubscribed" | "already" | "invalid";

export const NL_RESEND_MIN_INTERVAL_MINUTES = 10;
export const NL_MAX_SENDS_PER_DAY = 5;
export const NL_IP_WINDOW_MINUTES = 15;
export const NL_IP_MAX_PER_WINDOW = 5;

export function nlNormalizeEmail(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const e = input.trim().toLowerCase();
  if (e.length > EMAIL_MAX_LENGTH) return null;
  if (/[\r\n]/.test(e)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return null;
  return e;
}

function randomToken(): string {
  return randomBytes(32).toString("base64url");
}
export function nlHashToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}
export function nlIsPlausibleToken(t: unknown): t is string {
  return typeof t === "string" && /^[A-Za-z0-9_-]{43}$/.test(t);
}

/** Hash der IP mit Server-Secret, damit die IP nicht im Klartext gespeichert wird. */
export function nlIpHash(ip: string, secret: string): string {
  return createHmac("sha256", secret).update("nl-ip:" + ip, "utf8").digest("hex");
}

/** true = erlaubt. Zählt den Treffer im aktuellen Fenster. */
export async function nlCheckIpLimit(sql: Sql, ipHash: string, now: Date = new Date()): Promise<boolean> {
  const ms = NL_IP_WINDOW_MINUTES * 60_000;
  const windowStart = new Date(Math.floor(now.getTime() / ms) * ms).toISOString();
  const rows = await sql<{ hits: number }>`
    insert into newsletter_rate_limits (ip_hash, window_start, hits)
    values (${ipHash}, ${windowStart}, 1)
    on conflict (ip_hash, window_start) do update set hits = newsletter_rate_limits.hits + 1
    returning hits`;
  // Opportunistisch alte Fenster (> 24 h) löschen.
  await sql`delete from newsletter_rate_limits where window_start < ${new Date(now.getTime() - 24 * 3600_000).toISOString()}`;
  return (rows[0]?.hits ?? 1) <= NL_IP_MAX_PER_WINDOW;
}

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const NL_FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const NL_SERIF = "Georgia,'Times New Roman',Times,serif";

/** Farben des Newsletter-Redesigns vom 23.12.2026 (04_newsletter_final). */
const NL_C = {
  outer: "#E9E4D8",
  paper: "#FBF8F1",
  header: "#1B4332",
  ink: "#24302A",
  green: "#1B4332",
  sand: "#F3EEE3",
  button: "#E8D9B5",
  onDark: "#D8E3D5",
  onDarkRule: "#3A614E",
};

/** Gemeinsame <style>-Regeln wie im Newsletter-Redesign: Mobil + Dark Mode (inkl. Outlook.com). */
const NL_STYLE =
  "<style>\n" +
  "  :root { color-scheme: light dark; supported-color-schemes: light dark; }\n" +
  "  body, table, td, a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }\n" +
  "  table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; border-collapse:collapse; }\n" +
  "  img { -ms-interpolation-mode:bicubic; border:0; outline:none; text-decoration:none; }\n" +
  "  a[x-apple-data-detectors] { color:inherit !important; text-decoration:none !important; }\n" +
  "  @media only screen and (max-width:620px) {\n" +
  "    .wrap { width:100% !important; max-width:100% !important; }\n" +
  "    .px { padding-left:20px !important; padding-right:20px !important; }\n" +
  "    .h1 { font-size:24px !important; line-height:30px !important; }\n" +
  "    .btn a { display:block !important; text-align:center !important; }\n" +
  "    .issue { display:none !important; }\n" +
  "  }\n" +
  "  @media (prefers-color-scheme: dark) {\n" +
  "    .outer, body { background-color:#0F1A14 !important; }\n" +
  "    .paper { background-color:#16271E !important; }\n" +
  "    .tx, .tx strong { color:#E6EDE3 !important; }\n" +
  "    .fg, .fg strong { color:#CFE0C8 !important; }\n" +
  "    .muted { color:#B9CBB4 !important; }\n" +
  "    .sand { background-color:#1F3529 !important; }\n" +
  "    .lnk { color:#CFE0C8 !important; }\n" +
  "    .rule { border-color:#2E4638 !important; }\n" +
  "    .hdr { background-color:#102A1F !important; }\n" +
  "  }\n" +
  "  /* Outlook.com / Outlook App Dark Mode */\n" +
  "  [data-ogsc] .paper { background-color:#16271E !important; }\n" +
  "  [data-ogsc] .tx { color:#E6EDE3 !important; }\n" +
  "  [data-ogsc] .fg { color:#CFE0C8 !important; }\n" +
  "  [data-ogsc] .muted { color:#B9CBB4 !important; }\n" +
  "  [data-ogsc] .lnk { color:#CFE0C8 !important; }\n" +
  "  [data-ogsb] .outer { background-color:#0F1A14 !important; }\n" +
  "  [data-ogsb] .paper { background-color:#16271E !important; }\n" +
  "  [data-ogsb] .sand { background-color:#1F3529 !important; }\n" +
  "</style>";

/** Origin (https) für Links und Logo; ungültige oder relative SITE_URL -> https://klimakarma.app. */
export function nlSiteBase(siteUrl: string | undefined): string {
  const raw = (siteUrl ?? "").trim();
  try {
    const u = new URL(raw);
    if (u.protocol === "https:") return u.origin;
    // Nur lokale Entwicklung darf http verwenden.
    if (u.protocol === "http:" && (u.hostname === "localhost" || u.hostname === "127.0.0.1")) return u.origin;
  } catch {
    /* Fallback unten */
  }
  return "https://klimakarma.app";
}

/** Bestätigungs-Mail im Newsletter-Redesign (23.12.2026): 600 px, Kopf/Fuß Waldgrün, Logo links, DE & EN. */
export function buildNewsletterConfirmMail(confirmUrl: string, unsubUrl: string, locale: NewsletterLocale = "de") {
  const en = locale === "en";
  const t = en
    ? {
        subject: "One click: Confirm your KlimaKarma Newsletter",
        preheader: "One click and you're in: confirm your weekly KlimaKarma newsletter.",
        label: "Newsletter",
        eyebrow: "Confirm your subscription",
        h1: "One click away from KlimaKarma",
        hello: "Hi,",
        ask: "great to have you! Please confirm your subscription to the weekly KlimaKarma newsletter:",
        button: "Confirm subscription",
        fallback: "Button not working? Copy this link into your browser:",
        expect: "Once a week: one big question, three news stories, real sources.",
        valid: "The link is valid for 48 hours. You are only subscribed after confirming.",
        ignore: "If you did not sign up, just ignore this email. Without confirmation, you won't be subscribed.",
        questions: "Questions? Write to us at",
        why: "You are receiving this email because this address was used to sign up for the weekly KlimaKarma newsletter.",
        privacy: "Privacy",
        imprint: "Imprint",
        unsub: "Unsubscribe",
      }
    : {
        subject: "Kurz bestätigen: Dein KlimaKarma-Newsletter",
        preheader: "Nur noch ein Klick: Bestätige deine Anmeldung zum wöchentlichen KlimaKarma-Newsletter.",
        label: "Newsletter",
        eyebrow: "Anmeldung bestätigen",
        h1: "Noch ein Klick – dann bist du dabei",
        hello: "Hallo,",
        ask: "schön, dass du dabei sein willst! Bitte bestätige deine Anmeldung zum wöchentlichen KlimaKarma-Newsletter:",
        button: "Anmeldung bestätigen",
        fallback: "Der Button funktioniert nicht? Kopiere diesen Link in deinen Browser:",
        expect: "Jede Woche: eine große Frage, drei News, echte Quellen.",
        valid: "Der Link ist 48 Stunden gültig. Erst nach der Bestätigung bist du angemeldet.",
        ignore: "Wenn du dich nicht angemeldet hast, ignoriere diese Mail einfach. Ohne Bestätigung wirst du nicht angemeldet.",
        questions: "Fragen? Schreib uns an",
        why: "Du erhältst diese E-Mail, weil diese Adresse für den wöchentlichen KlimaKarma-Newsletter eingetragen wurde.",
        privacy: "Datenschutz",
        imprint: "Impressum",
        unsub: "Abmelden",
      };
  let origin = "https://klimakarma.app";
  try {
    origin = nlSiteBase(new URL(confirmUrl).origin);
  } catch {
    /* Fallback */
  }
  const c = esc(confirmUrl);
  const privacyUrl = origin + "/datenschutz/website";
  const imprintUrl = origin + "/impressum";

  const text = [
    t.hello,
    "",
    t.ask,
    confirmUrl,
    "",
    t.expect,
    "",
    t.valid,
    t.ignore,
    "",
    t.questions + " team@klimakarma.app.",
    "",
    "--",
    "KlimaKarma · " + origin.replace(/^https?:\/\//, ""),
    t.why,
    t.privacy + ": " + privacyUrl + " · " + t.imprint + ": " + imprintUrl + " · team@klimakarma.app",
    t.unsub + ": " + unsubUrl,
  ].join("\n");

  const p = (s: string, extra = "") =>
    '<p class="tx" style="margin:0 0 12px 0;font-family:' + NL_FONT + ";font-size:16px;line-height:23px;color:" + NL_C.ink + ";" + extra + '">' + s + "</p>";

  // Sandfarbener Pill-Button wie im Redesign, auf Waldgrün-Fläche; VML-Fallback für Outlook.
  const button =
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;">\n<tr>\n' +
    '<td align="center" bgcolor="' + NL_C.button + '" style="background-color:' + NL_C.button + ';border-radius:22px;">\n' +
    '<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="' + c +
    '" style="height:44px;v-text-anchor:middle;width:260px;" arcsize="50%" stroke="f" fillcolor="' + NL_C.button +
    '"><w:anchorlock/><center style="color:' + NL_C.green + ';font-family:Arial,sans-serif;font-size:15px;font-weight:bold;">' + esc(t.button) +
    "</center></v:roundrect><![endif]-->\n" +
    '<!--[if !mso]><!--><a href="' + c + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:12px 28px;font-family:' +
    NL_FONT + ";font-size:15px;line-height:20px;font-weight:bold;color:" + NL_C.green + ";text-decoration:none;border-radius:22px;background-color:" + NL_C.button +
    ';">' + esc(t.button) + " &rarr;</a><!--<![endif]-->\n</td>\n</tr>\n</table>";

  const content = [
    p("<strong>" + esc(t.hello) + "</strong> " + esc(t.ask)),
    '<p class="fg" style="margin:6px 0 6px 0;font-family:' + NL_FONT + ";font-size:12px;line-height:16px;letter-spacing:1.6px;text-transform:uppercase;font-weight:bold;color:" + NL_C.green + ';">' + esc(t.eyebrow) + "</p>",
    '<h1 class="h1 fg" style="margin:0 0 16px 0;font-family:' + NL_SERIF + ";font-weight:normal;font-size:26px;line-height:32px;color:" + NL_C.green + ';mso-line-height-rule:exactly;">' + esc(t.h1) + "</h1>",
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' + NL_C.header + '" class="hdr" style="margin:0 0 14px 0;background-color:' + NL_C.header + ';border-radius:10px;">\n' +
      '<tr><td class="btn" align="center" style="padding:18px 20px;">' + button + "</td></tr>\n</table>",
    '<p class="muted" style="margin:0 0 6px 0;font-family:' + NL_FONT + ';font-size:13px;line-height:20px;color:#5C6B62;text-align:center;">' + esc(t.fallback) + "</p>",
    '<p style="margin:0 0 18px 0;font-family:' + NL_FONT + ';font-size:13px;line-height:20px;text-align:center;word-break:break-all;"><a href="' + c +
      '" target="_blank" rel="noopener noreferrer" class="lnk" style="color:' + NL_C.green + ';text-decoration:underline;word-break:break-all;">' + c + "</a></p>",
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' + NL_C.sand + '" class="sand" style="margin:0 0 16px 0;background-color:' + NL_C.sand + ';border-radius:10px;"><tr>' +
      '<td width="4" bgcolor="' + NL_C.green + '" style="width:4px;background-color:' + NL_C.green + ';border-radius:10px 0 0 10px;font-size:0;line-height:0;">&nbsp;</td>' +
      '<td class="tx" style="padding:10px 16px 10px 14px;font-family:' + NL_FONT + ";font-size:15px;line-height:21px;color:" + NL_C.ink + ';">' + esc(t.expect) + "</td></tr></table>",
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="rule muted" style="border-top:1px solid #E4DCCB;padding-top:14px;font-family:' +
      NL_FONT + ';font-size:13px;line-height:20px;color:#5C6B62;">' +
      esc(t.ignore) + "<br>" + esc(t.valid) + "</td></tr></table>",
    '<p class="tx" style="margin:14px 0 0 0;font-family:' + NL_FONT + ";font-size:15px;line-height:21px;color:" + NL_C.ink + ';">' + esc(t.questions) +
      ' <a href="mailto:team@klimakarma.app" class="lnk" style="color:' + NL_C.green + ';text-decoration:underline;">team@klimakarma.app</a>.</p>',
  ].join("\n");

  const footLink = (href: string, label: string, bold = false) =>
    '<a href="' + esc(href) + '" class="fl" style="color:' + NL_C.paper + ";text-decoration:underline;" + (bold ? "font-weight:bold;" : "") + '">' + esc(label) + "</a>";

  const html =
    '<!doctype html>\n<html lang="' + locale + '" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">\n<head>\n' +
    '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n' +
    '<meta http-equiv="X-UA-Compatible" content="IE=edge">\n<meta name="x-apple-disable-message-reformatting">\n' +
    '<meta name="color-scheme" content="light dark">\n<meta name="supported-color-schemes" content="light dark">\n' +
    "<title>" + esc(t.subject) + "</title>\n" +
    "<!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml>\n" +
    "<style>table,td,p,h1,h2,h3,a{font-family:Arial,Helvetica,sans-serif !important;}</style><![endif]-->\n" +
    NL_STYLE + "\n</head>\n" +
    '<body class="outer" style="margin:0;padding:0;background-color:' + NL_C.outer + ';">\n' +
    '<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">' + esc(t.preheader) + "</div>\n" +
    '<table role="presentation" class="outer" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' + NL_C.outer + '" style="background-color:' + NL_C.outer + ';">\n<tr><td align="center" style="padding:6px 0;">\n' +
    '<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->\n' +
    '<table role="presentation" class="wrap paper" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="' + NL_C.paper + '" style="width:600px;max-width:600px;background-color:' + NL_C.paper + ';border-radius:14px;overflow:hidden;">\n' +
    "\n<!-- Kopf -->\n" +
    '<tr><td class="hdr px" bgcolor="' + NL_C.header + '" style="background-color:' + NL_C.header + ';padding:8px 32px;">\n' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>\n' +
    '<td valign="middle" width="52" style="width:52px;">\n' +
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" bgcolor="' + NL_C.paper + '" style="background-color:' + NL_C.paper + ';border-radius:10px;"><tr><td style="padding:5px 6px;line-height:0;">\n' +
    '<img src="' + esc(origin + "/email/logo.png") + '" width="30" height="28" alt="KlimaKarma" style="display:block;width:30px;height:28px;border:0;">\n' +
    "</td></tr></table></td>\n" +
    '<td valign="middle" style="padding-left:12px;font-family:' + NL_SERIF + ";font-size:21px;line-height:26px;color:" + NL_C.paper + ';">KlimaKarma</td>\n' +
    '<td class="issue" valign="middle" align="right" style="font-family:' + NL_FONT + ";font-size:12px;line-height:16px;letter-spacing:1.2px;text-transform:uppercase;color:" + NL_C.onDark + ';">' + esc(t.label) + "</td>\n" +
    "</tr></table>\n</td></tr>\n" +
    "\n<!-- Inhalt -->\n" +
    '<tr><td class="px" style="padding:22px 32px 22px 32px;">\n' + content + "\n</td></tr>\n" +
    "\n<!-- Footer -->\n" +
    '<tr><td class="hdr px" bgcolor="' + NL_C.header + '" style="background-color:' + NL_C.header + ';padding:12px 32px 12px 32px;">\n' +
    '<p style="margin:0 0 8px 0;font-family:' + NL_FONT + ";font-size:13px;line-height:21px;color:" + NL_C.onDark + ';">' + esc(t.why) + " <span>" +
    footLink(unsubUrl, t.unsub, true) +
    ' &nbsp;&middot;&nbsp; <a href="mailto:team@klimakarma.app" class="fl" style="color:' + NL_C.paper + ';text-decoration:underline;">team@klimakarma.app</a>' +
    " &nbsp;&middot;&nbsp; " + footLink(privacyUrl, t.privacy) +
    " &nbsp;&middot;&nbsp; " + footLink(imprintUrl, t.imprint) +
    "</span></p>\n" +
    '<p style="margin:0;padding-top:7px;border-top:1px solid ' + NL_C.onDarkRule + ";font-family:" + NL_FONT + ";font-size:12px;line-height:18px;color:" + NL_C.onDark + ';"><strong>KlimaKarma</strong> &nbsp;&middot;&nbsp; <a href="' +
    esc(origin) + '/" class="fl" style="color:' + NL_C.onDark + ';text-decoration:none;">klimakarma.app</a></p>\n' +
    "</td></tr>\n\n</table>\n<!--[if mso]></td></tr></table><![endif]-->\n</td></tr></table>\n</body>\n</html>";
  return { subject: t.subject, text, html };
}

/** Header für jede Newsletter-Mail (RFC 2369 / RFC 8058 One-Click). */
export type NewsletterLocale = "de" | "en";

/** Nur 'de' oder 'en'; alles andere (auch fehlend) wird 'de'. */
export function nlLocale(input: unknown): NewsletterLocale {
  return input === "en" ? "en" : "de";
}

export function newsletterListHeaders(unsubApiUrl: string, locale: NewsletterLocale = "de"): Record<string, string> {
  const subject = locale === "en" ? "Unsubscribe%20newsletter" : "Newsletter%20abmelden";
  return {
    "List-Unsubscribe": "<" + unsubApiUrl + ">, <mailto:team@klimakarma.app?subject=" + subject + ">",
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
  };
}

export function nlUrls(siteUrl: string, confirmToken: string, unsubToken: string, locale: NewsletterLocale = "de") {
  const base = nlSiteBase(siteUrl);
  const lang = "&lang=" + locale;
  return {
    confirmUrl: base + "/newsletter/bestaetigen?t=" + encodeURIComponent(confirmToken) + lang,
    unsubUrl: base + "/newsletter/abmelden?t=" + encodeURIComponent(unsubToken) + lang,
    unsubApiUrl: base + "/api/newsletter/unsubscribe?t=" + encodeURIComponent(unsubToken),
  };
}

interface Row {
  id: string;
  email: string;
  status: string;
  unsub_token: string;
  locale: string;
}

export interface NewsletterDeps {
  sql: Sql;
  mailer: ConfirmationMailer;
  siteUrl: string;
  now?: () => Date;
}

export async function newsletterSignup(
  deps: NewsletterDeps,
  input: { email: unknown; honeypot?: unknown; locale?: unknown },
): Promise<NewsletterSignupResult> {
  // Honeypot ausgefüllt: Bot. Gleiche neutrale Antwort, nichts speichern, nichts senden.
  if (typeof input.honeypot === "string" && input.honeypot.trim() !== "") return "pending";
  const email = nlNormalizeEmail(input.email);
  if (!email) return "invalid";
  const locale = nlLocale(input.locale);
  if (!deps.mailer.delivers || !deps.mailer.sendMail) return "mail_unavailable";

  const { sql, mailer } = deps;
  const now = deps.now?.() ?? new Date();
  const nowIso = now.toISOString();
  const expiresIso = new Date(now.getTime() + CONFIRM_VALID_HOURS * 3600_000).toISOString();
  const token = randomToken();
  const hash = nlHashToken(token);

  const existing = (
    await sql<Row>`select id, email, status, unsub_token, locale from newsletter_subscribers where lower(email) = ${email}`
  )[0];

  let unsubToken: string;
  let send = false;

  if (!existing) {
    unsubToken = randomToken();
    const inserted = await sql<{ id: string }>`
      insert into newsletter_subscribers (id, email, status, requested_at, consent_text_version, consent_text,
        confirm_token_hash, confirm_sent_at, confirm_expires_at, unsub_token, last_sent_at, send_count, send_window_start, locale)
      values (${crypto.randomUUID()}, ${email}, 'pending', ${nowIso}, ${NEWSLETTER_CONSENT_VERSION}, ${newsletterConsentText(locale)},
        ${hash}, ${nowIso}, ${expiresIso}, ${unsubToken}, ${nowIso}, 1, ${nowIso}, ${locale})
      on conflict (email) do nothing
      returning id`;
    if (inserted.length !== 1) return "pending"; // parallele Anmeldung derselben Adresse
    send = true;
  } else {
    unsubToken = existing.unsub_token;
    if (existing.status === "confirmed") return "pending"; // nichts senden, neutral antworten

    // Erneute unbestätigte Anmeldung: gewählte Sprache übernehmen (auch wenn wegen Cooldown keine Mail rausgeht).
    await sql`update newsletter_subscribers set locale = ${locale} where id = ${existing.id} and status <> 'confirmed'`;

    // pending oder unsubscribed: neue Bestätigung nötig, aber nur innerhalb der Limits. Atomar.
    const updated = await sql<{ id: string }>`
      update newsletter_subscribers
         set status = 'pending',
             requested_at = ${nowIso},
             consent_text_version = ${NEWSLETTER_CONSENT_VERSION},
             consent_text = ${newsletterConsentText(locale)},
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
               else send_window_start end
       where id = ${existing.id}
         and status <> 'confirmed'
         and (last_sent_at is null
              or last_sent_at <= ${nowIso}::timestamptz - make_interval(mins => ${NL_RESEND_MIN_INTERVAL_MINUTES}))
         and (send_window_start is null
              or send_window_start < ${nowIso}::timestamptz - interval '24 hours'
              or send_count < ${NL_MAX_SENDS_PER_DAY})
      returning id`;
    send = updated.length === 1;
    // unsubscribed bleibt bis zur Bestätigung unsubscribed? Nein: status wird 'pending', confirmed_at bleibt als Historie.
  }

  if (!send) return "pending";

  const urls = nlUrls(deps.siteUrl, token, unsubToken, locale);
  const mail = buildNewsletterConfirmMail(urls.confirmUrl, urls.unsubUrl, locale);
  const res = await mailer.sendMail!({
    to: email,
    ...mail,
    headers: newsletterListHeaders(urls.unsubApiUrl, locale),
  });
  if (!res.delivered) {
    // Versand fehlgeschlagen: Cooldown zurücksetzen, damit ein erneuter Versuch nicht blockiert.
    await sql`update newsletter_subscribers set last_sent_at = null where confirm_token_hash = ${hash}`;
    return "mail_unavailable";
  }
  return "pending";
}

export async function newsletterConfirm(
  sql: Sql,
  token: unknown,
  now: Date = new Date(),
): Promise<NewsletterConfirmResult> {
  if (!nlIsPlausibleToken(token)) return "invalid";
  const hash = nlHashToken(token);
  const nowIso = now.toISOString();
  const updated = await sql<{ id: string }>`
    update newsletter_subscribers
       set status = 'confirmed', confirmed_at = ${nowIso}, confirm_token_hash = null, confirm_expires_at = null,
           unsubscribed_at = null
     where confirm_token_hash = ${hash}
       and confirm_expires_at > ${nowIso}::timestamptz
       and status = 'pending'
    returning id`;
  if (updated.length === 1) return "confirmed";
  return "invalid";
}

/**
 * Abmelden per individuellem Token. Wirkt NUR auf den Newsletter, nie auf die Warteliste.
 * Idempotent. Das Abmelde-Token bleibt gleich, damit alte Links weiter funktionieren.
 */
export async function newsletterUnsubscribe(
  sql: Sql,
  token: unknown,
  now: Date = new Date(),
): Promise<NewsletterUnsubResult> {
  if (!nlIsPlausibleToken(token)) return "invalid";
  const rows = await sql<{ id: string; status: string }>`
    select id, status from newsletter_subscribers where unsub_token = ${token}`;
  const row = rows[0];
  if (!row) return "invalid";
  if (row.status === "unsubscribed") return "already";
  await sql`
    update newsletter_subscribers
       set status = 'unsubscribed', unsubscribed_at = ${now.toISOString()},
           confirm_token_hash = null, confirm_expires_at = null
     where id = ${row.id}`;
  return "unsubscribed";
}

export function nlSafeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Gespeicherte Sprache zu einem Bestätigungs- oder Abmelde-Token (für Seiten ohne lang-Parameter). */
export async function newsletterLocaleForToken(
  sql: Sql,
  kind: "confirm" | "unsub",
  token: unknown,
): Promise<NewsletterLocale | null> {
  if (!nlIsPlausibleToken(token)) return null;
  const rows =
    kind === "confirm"
      ? await sql<{ locale: string }>`select locale from newsletter_subscribers where confirm_token_hash = ${nlHashToken(token)}`
      : await sql<{ locale: string }>`select locale from newsletter_subscribers where unsub_token = ${token}`;
  return rows[0] ? nlLocale(rows[0].locale) : null;
}
