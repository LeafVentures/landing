/**
 * Datenschutzhinweis am Wartelisten-Formular. Client-sicher (keine Server-Abhängigkeiten).
 * Der SERVER speichert den Text, der zu seiner Version gehört — nie einen vom Client gelieferten Text.
 * Version erhöhen, sobald sich der Wortlaut ändert.
 *
 * Quelle: /workspace/legal/entwuerfe/warteliste_hinweis.md (Stand 15.12.2026, UNGEPRÜFTER ENTWURF).
 */
export const CONSENT_VERSION = "2026-12-15-entwurf-1";

export const CONSENT_TEXT =
  "Mit dem Eintragen willigst du ein, dass wir dir per E-Mail Bescheid geben, sobald KlimaKarma " +
  "in deiner Stadt startet. Du bekommst zuerst eine Bestätigungs-Mail und wirst erst nach dem " +
  "Klick auf den Link eingetragen. Du kannst dich jederzeit abmelden. Mehr dazu in der Datenschutzerklärung.";

export const EMAIL_MAX_LENGTH = 254;

/** Gültigkeit des Bestätigungslinks in Stunden. [Vorschlag, nicht rechtlich festgelegt] */
export const CONFIRM_VALID_HOURS = 48;
