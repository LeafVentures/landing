/**
 * Vorlagen für die Double-Opt-in-Mails.
 *
 * Bestätigungs-Mail: Deutsch, Du-Form wie die Website, keine Zahlen, keine Umweltversprechen.
 * Absender: "KlimaKarma <team@klimakarma.app>" (Domain muss in Resend verifiziert sein).
 *
 * HTML: tabellenbasiert, nur Inline-CSS, max. 560 px, Systemschriften. Farben wie die Landingpage
 * (dunkler Kopf #080b0a, Grün #9fb896 / #0a7f45). Logo: PNG unter <SITE_URL>/email/logo.png
 * (public/email/logo.png), da viele Mail-Clients SVG blockieren.
 */

export const CONFIRMATION_MAIL_FROM = "KlimaKarma <team@klimakarma.app>";
export const CONFIRMATION_MAIL_SUBJECT =
  "Bitte bestätige deine Anmeldung zur KlimaKarma-Warteliste";
export const NOTIFY_MAIL_SUBJECT = "Neue Waitlist-Anmeldung";
export const DEFAULT_NOTIFY_TO = "team.klimakarma@gmail.com";
export const DEFAULT_SITE_URL = "https://klimakarma.app";
export const LOGO_PATH = "/email/logo.png";

export interface ConfirmationMailTemplateInput {
  confirmUrl: string;
  /** Zeitpunkt der Eintragung. */
  requestedAt: Date;
  /** Basis-URL der Website für das Logo. Standard: Origin des Bestätigungslinks. */
  siteUrl?: string;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const fmtDate = (d: Date) =>
  new Intl.DateTimeFormat("de-DE", { dateStyle: "long", timeZone: "Europe/Berlin" }).format(d);

/** Datum + Uhrzeit in Europe/Berlin, z. B. "16.12.2026, 12:45:03 MEZ". */
export const fmtBerlin = (d: Date) =>
  new Intl.DateTimeFormat("de-DE", {
    dateStyle: "short",
    timeStyle: "long",
    timeZone: "Europe/Berlin",
  }).format(d);

/** Origin einer URL ohne Schrägstrich am Ende; bei ungültiger URL der Standard. */
export function siteOrigin(url: string | undefined): string {
  try {
    const u = new URL((url ?? "").trim() || DEFAULT_SITE_URL);
    if (u.protocol !== "https:" && u.protocol !== "http:") return DEFAULT_SITE_URL;
    return u.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";

const C = {
  page: "#eef1ec",
  card: "#ffffff",
  header: "#080b0a",
  ink: "#14201a",
  body: "#3d4a42",
  muted: "#6b7a70",
  line: "#e1e7e0",
  accent: "#9fb896",
  green: "#0a7f45",
  greenSoft: "#f1f7f2",
};

/** Gemeinsamer Rahmen: Kopf mit Wortmarke + Logo (rechts), Inhalt, Fußzeile. */
function layout(opts: {
  origin: string;
  preheader: string;
  label?: string;
  content: string;
}): string {
  const logo = opts.origin + LOGO_PATH;
  const label = opts.label
    ? '<td align="right" valign="middle" style="font-family:' +
      FONT +
      ";font-size:12px;line-height:16px;letter-spacing:1.2px;text-transform:uppercase;color:" +
      C.accent +
      ';">' +
      esc(opts.label) +
      "</td>"
    : "";
  return (
    '<!DOCTYPE html>\n<html lang="de" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">\n<head>\n' +
    '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n' +
    '<meta name="x-apple-disable-message-reformatting">\n<meta name="color-scheme" content="light">\n<meta name="supported-color-schemes" content="light">\n' +
    "<title>KlimaKarma</title>\n<!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->\n</head>\n" +
    '<body style="margin:0;padding:0;background-color:' +
    C.page +
    ';-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">\n' +
    '<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;">' +
    esc(opts.preheader) +
    "</div>\n" +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' +
    C.page +
    '" style="background-color:' +
    C.page +
    ';">\n<tr>\n' +
    '<td align="center" style="padding:32px 12px;">\n<!--[if mso]><table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->\n' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;">\n<tr>\n' +
    '<td bgcolor="' +
    C.header +
    '" style="background-color:' +
    C.header +
    ';border-radius:16px 16px 0 0;padding:22px 32px;">\n' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">\n<tr>\n' +
    '<td valign="middle" style="font-family:' +
    FONT +
    ';font-size:20px;line-height:24px;font-weight:600;color:#e8efe6;letter-spacing:-0.2px;">KlimaKarma</td>\n' +
    label +
    "\n" +
    '<td align="right" valign="middle" width="56" style="width:56px;padding-left:16px;"><img src="' +
    esc(logo) +
    '" width="46" height="44" alt="KlimaKarma" style="display:block;width:46px;height:44px;border:0;outline:none;text-decoration:none;"></td>\n' +
    "</tr>\n</table>\n</td>\n</tr>\n" +
    '<tr>\n<td height="4" bgcolor="' +
    C.green +
    '" style="height:4px;line-height:4px;font-size:0;background-color:' +
    C.green +
    ';">&nbsp;</td>\n</tr>\n' +
    '<tr>\n<td bgcolor="' +
    C.card +
    '" style="background-color:' +
    C.card +
    ";padding:36px 32px 32px 32px;border-left:1px solid " +
    C.line +
    ";border-right:1px solid " +
    C.line +
    ';">\n' +
    opts.content +
    "\n</td>\n</tr>\n<tr>\n" +
    '<td bgcolor="' +
    C.card +
    '" align="center" style="background-color:' +
    C.card +
    ";border-radius:0 0 16px 16px;border:1px solid " +
    C.line +
    ";border-top:1px solid " +
    C.line +
    ";padding:18px 32px;font-family:" +
    FONT +
    ";font-size:12px;line-height:18px;color:" +
    C.muted +
    ';">\n' +
    'KlimaKarma &middot; <a href="' +
    esc(opts.origin) +
    '/" style="color:' +
    C.muted +
    ';text-decoration:none;">klimakarma.app</a>' +
    ' &middot; <a href="' +
    esc(opts.origin) +
    '/datenschutz/website" style="color:' +
    C.muted +
    ';text-decoration:underline;">Datenschutz</a>' +
    ' &middot; <a href="' +
    esc(opts.origin) +
    '/impressum" style="color:' +
    C.muted +
    ';text-decoration:underline;">Impressum</a>\n' +
    "</td>\n</tr>\n</table>\n<!--[if mso]></td></tr></table><![endif]-->\n</td>\n</tr>\n</table>\n</body>\n</html>"
  );
}

/** Bulletproof-Button (Tabelle + VML für Outlook). */
function button(href: string, text: string): string {
  const h = esc(href);
  return (
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;">\n<tr>\n' +
    '<td align="center" bgcolor="' +
    C.green +
    '" style="background-color:' +
    C.green +
    ';border-radius:12px;">\n' +
    '<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="' +
    h +
    '" style="height:52px;v-text-anchor:middle;width:280px;" arcsize="23%" stroke="f" fillcolor="' +
    C.green +
    '"><w:anchorlock/><center style="color:#ffffff;font-family:Arial,sans-serif;font-size:17px;font-weight:bold;">' +
    esc(text) +
    "</center></v:roundrect><![endif]-->\n" +
    '<!--[if !mso]><!--><a href="' +
    h +
    '" target="_blank" style="display:inline-block;padding:16px 40px;font-family:' +
    FONT +
    ";font-size:17px;line-height:20px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:12px;background-color:" +
    C.green +
    ';">' +
    esc(text) +
    "</a><!--<![endif]-->\n" +
    "</td>\n</tr>\n</table>"
  );
}

export function buildConfirmationMail(input: ConfirmationMailTemplateInput): {
  from: string;
  subject: string;
  text: string;
  html: string;
} {
  const origin = siteOrigin(input.siteUrl ?? input.confirmUrl);
  const date = fmtDate(input.requestedAt);
  const intro =
    "jemand, hoffentlich du, hat diese E-Mail-Adresse am " +
    date +
    " auf klimakarma.app für die KlimaKarma-Warteliste eingetragen.";
  const after =
    "Erst danach nehmen wir dich auf die Warteliste. Wir schreiben dir dann, sobald KlimaKarma in deiner Stadt startet.";
  const notyou =
    "Warst du das nicht? Dann ignorier diese E-Mail einfach. Ohne Bestätigung nehmen wir dich nicht auf.";
  const url = esc(input.confirmUrl);

  const text = [
    "Hallo,",
    "",
    intro,
    "",
    "Bitte bestätige deine Anmeldung mit einem Klick auf diesen Link:",
    input.confirmUrl,
    "",
    after,
    "",
    notyou,
    "Der Link ist 48 Stunden gültig.",
    "",
    "--",
    "KlimaKarma · klimakarma.app",
      "Datenschutz: " + origin + "/datenschutz/website · Impressum: " + origin + "/impressum",
  ].join("\n");

  const p = (s: string) =>
    '<p style="margin:0 0 16px 0;font-family:' +
    FONT +
    ";font-size:16px;line-height:26px;color:" +
    C.body +
    ';">' +
    s +
    "</p>";

  const content = [
    '<h1 style="margin:0 0 16px 0;font-family:' +
      FONT +
      ";font-size:26px;line-height:34px;font-weight:700;color:" +
      C.ink +
      ';letter-spacing:-0.3px;">Nur noch ein Klick</h1>',
    p("Hallo,"),
    p(esc(intro)),
    p("Bitte bestätige deine Anmeldung mit einem Klick:"),
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 18px 0;"><tr><td align="center">' +
      button(input.confirmUrl, "Anmeldung bestätigen") +
      "</td></tr></table>",
    '<p style="margin:0 0 6px 0;font-family:' +
      FONT +
      ";font-size:13px;line-height:20px;color:" +
      C.muted +
      ';text-align:center;">Der Button funktioniert nicht? Kopiere diesen Link in deinen Browser:</p>',
    '<p style="margin:0 0 24px 0;font-family:' +
      FONT +
      ';font-size:13px;line-height:20px;text-align:center;word-break:break-all;"><a href="' +
      url +
      '" target="_blank" style="color:' +
      C.green +
      ';text-decoration:underline;word-break:break-all;">' +
      url +
      "</a></p>",
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px 0;"><tr><td bgcolor="' +
      C.greenSoft +
      '" style="background-color:' +
      C.greenSoft +
      ";border-left:4px solid " +
      C.accent +
      ";border-radius:8px;padding:14px 16px;font-family:" +
      FONT +
      ";font-size:15px;line-height:23px;color:" +
      C.body +
      ';">' +
      esc(after) +
      "</td></tr></table>",
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:1px solid ' +
      C.line +
      ";padding-top:18px;font-family:" +
      FONT +
      ";font-size:13px;line-height:20px;color:" +
      C.muted +
      ';">' +
      esc(notyou) +
      "<br>Der Link ist 48 Stunden gültig.</td></tr></table>",
  ].join("\n");

  const html = layout({
    origin,
    preheader: "Bitte bestätige deine Anmeldung zur KlimaKarma-Warteliste.",
    label: "Warteliste",
    content,
  });

  return { from: CONFIRMATION_MAIL_FROM, subject: CONFIRMATION_MAIL_SUBJECT, text, html };
}

/** Interne Info-Mail an das Team nach erfolgreicher Bestätigung. */
export function buildNotifyMail(input: { email: string; confirmedAt: Date; siteUrl?: string }): {
  from: string;
  subject: string;
  text: string;
  html: string;
} {
  const origin = siteOrigin(input.siteUrl);
  const when = fmtBerlin(input.confirmedAt) + " (Europe/Berlin)";
  const row = (k: string, v: string) =>
    '<tr><td style="padding:10px 0;border-bottom:1px solid ' +
    C.line +
    ";font-family:" +
    FONT +
    ";font-size:13px;line-height:20px;color:" +
    C.muted +
    ';width:130px;" valign="top">' +
    k +
    '</td><td style="padding:10px 0;border-bottom:1px solid ' +
    C.line +
    ";font-family:" +
    FONT +
    ";font-size:15px;line-height:20px;color:" +
    C.ink +
    ';word-break:break-all;" valign="top">' +
    v +
    "</td></tr>";
  const content = [
    '<h1 style="margin:0 0 16px 0;font-family:' +
      FONT +
      ";font-size:24px;line-height:32px;font-weight:700;color:" +
      C.ink +
      ';letter-spacing:-0.3px;">Neue bestätigte Anmeldung</h1>',
    '<p style="margin:0 0 20px 0;font-family:' +
      FONT +
      ";font-size:16px;line-height:26px;color:" +
      C.body +
      ';">Neue bestätigte Anmeldung zur KlimaKarma-Warteliste.</p>',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">' +
      row(
        "E-Mail-Adresse",
        '<a href="mailto:' +
          esc(input.email) +
          '" style="color:' +
          C.green +
          ';text-decoration:none;">' +
          esc(input.email) +
          "</a>",
      ) +
      row("Bestätigt am", esc(when)) +
      "</table>",
  ].join("\n");
  return {
    from: CONFIRMATION_MAIL_FROM,
    subject: NOTIFY_MAIL_SUBJECT,
    text: [
      "Neue bestätigte Anmeldung zur KlimaKarma-Warteliste.",
      "",
      "E-Mail-Adresse: " + input.email,
      "Bestätigt am: " + when,
      "",
      "--",
      "KlimaKarma · klimakarma.app",
      "Datenschutz: " + origin + "/datenschutz/website · Impressum: " + origin + "/impressum",
    ].join("\n"),
    html: layout({
      origin,
      preheader: "Neue bestätigte Anmeldung zur KlimaKarma-Warteliste.",
      label: "Team-Info",
      content,
    }),
  };
}
