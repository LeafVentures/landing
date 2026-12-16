/**
 * Vorlagen für die Double-Opt-in-Mails.
 *
 * Bestätigungs-Mail: Deutsch, Du-Form wie die Website, keine Zahlen, keine Umweltversprechen.
 * Absender: "KlimaKarma <team@klimakarma.app>" (Domain muss in Resend verifiziert sein).
 */

export const CONFIRMATION_MAIL_FROM = "KlimaKarma <team@klimakarma.app>";
export const CONFIRMATION_MAIL_SUBJECT =
  "Bitte bestätige deine Anmeldung zur KlimaKarma-Warteliste";
export const NOTIFY_MAIL_SUBJECT = "Neue Waitlist-Anmeldung";
export const DEFAULT_NOTIFY_TO = "team.klimakarma@gmail.com";

export interface ConfirmationMailTemplateInput {
  confirmUrl: string;
  /** Zeitpunkt der Eintragung. */
  requestedAt: Date;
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

export function buildConfirmationMail(input: ConfirmationMailTemplateInput): {
  from: string;
  subject: string;
  text: string;
  html: string;
} {
  const date = fmtDate(input.requestedAt);
  const intro = `jemand, hoffentlich du, hat diese E-Mail-Adresse am ${date} auf klimakarma.app für die KlimaKarma-Warteliste eingetragen.`;
  const after =
    "Erst danach nehmen wir dich auf die Warteliste. Wir schreiben dir dann, sobald KlimaKarma in deiner Stadt startet.";
  const notyou =
    "Warst du das nicht? Dann ignorier diese E-Mail einfach. Ohne Bestätigung nehmen wir dich nicht auf.";
  const privacy = "Mehr zum Datenschutz: https://klimakarma.app/datenschutz";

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
    privacy,
  ].join("\n");

  const p = (s: string) => `<p>${s}</p>`;
  const html =
    p("Hallo,") +
    p(esc(intro)) +
    p(
      `Bitte bestätige deine Anmeldung mit einem Klick:<br><a href="${esc(input.confirmUrl)}"><strong>Anmeldung bestätigen</strong></a>`,
    ) +
    p(esc(after)) +
    p(`${esc(notyou)}<br>Der Link ist 48 Stunden gültig.`) +
    p(`<a href="https://klimakarma.app/datenschutz">Mehr zum Datenschutz</a>`);

  return { from: CONFIRMATION_MAIL_FROM, subject: CONFIRMATION_MAIL_SUBJECT, text, html };
}

/** Interne Info-Mail an das Team nach erfolgreicher Bestätigung. */
export function buildNotifyMail(input: { email: string; confirmedAt: Date }): {
  from: string;
  subject: string;
  text: string;
} {
  return {
    from: CONFIRMATION_MAIL_FROM,
    subject: NOTIFY_MAIL_SUBJECT,
    text: [
      "Neue bestätigte Anmeldung zur KlimaKarma-Warteliste.",
      "",
      `E-Mail-Adresse: ${input.email}`,
      `Bestätigt am: ${fmtBerlin(input.confirmedAt)} (Europe/Berlin)`,
    ].join("\n"),
  };
}
