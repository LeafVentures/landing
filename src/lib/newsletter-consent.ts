/**
 * Datenschutzhinweis am Newsletter-Formular. Client-sicher (keine Server-Abhängigkeiten).
 * Der SERVER speichert den Text, der zu seiner Version gehört — nie einen vom Client gelieferten Text.
 * UNGEPRÜFTER ENTWURF — Wortlaut von Recht zu prüfen.
 */
export const NEWSLETTER_CONSENT_VERSION = "newsletter-2026-12-18-entwurf-2";

export const NEWSLETTER_CONSENT_TEXT =
  "Ich möchte den wöchentlichen KlimaKarma-Newsletter per E-Mail erhalten. Ich bekomme zuerst eine Bestätigungs-Mail " +
  "und bin erst nach dem Klick auf den Link angemeldet. Ich kann mich jederzeit über den Abmeldelink " +
  "in jeder Newsletter-Mail abmelden. Mehr dazu in der Datenschutzerklärung.";

export const NEWSLETTER_CONSENT_TEXT_EN =
  "I would like to receive the weekly KlimaKarma newsletter by email. I will first receive a confirmation email " +
  "and am only subscribed after clicking the link. I can unsubscribe at any time via the unsubscribe link " +
  "in every newsletter email. More in the privacy policy.";

/** Gespeicherter Einwilligungstext passend zur gewählten Sprache. */
export function newsletterConsentText(locale: "de" | "en"): string {
  return locale === "en" ? NEWSLETTER_CONSENT_TEXT_EN : NEWSLETTER_CONSENT_TEXT;
}
