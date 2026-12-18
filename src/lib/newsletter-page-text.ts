import type { NewsletterLocale } from "./newsletter-core";

/** Seiten-Texte für Bestätigung und Abmeldung (client-sicher, keine Server-Abhängigkeiten). */
export function pageLocale(v: unknown): NewsletterLocale | null {
  return v === "en" || v === "de" ? v : null;
}

export const CONFIRM_PAGE = {
  de: {
    title: "Newsletter-Anmeldung bestätigen",
    intro: "Bitte bestätige mit einem Klick, dass du den wöchentlichen KlimaKarma-Newsletter erhalten möchtest.",
    button: "Anmeldung bestätigen",
    wait: "Bitte warten…",
    confirmed: "Danke! Deine Newsletter-Anmeldung ist bestätigt.",
    already: "Deine Newsletter-Anmeldung ist bereits bestätigt.",
    invalid: "Dieser Link ist ungültig oder abgelaufen. Bitte melde dich auf der Startseite erneut an.",
    error: "Das hat gerade nicht geklappt. Bitte versuche es später noch einmal.",
  },
  en: {
    title: "Confirm newsletter subscription",
    intro: "Please confirm with one click that you would like to receive the weekly KlimaKarma newsletter.",
    button: "Confirm subscription",
    wait: "Please wait…",
    confirmed: "Thank you! Your newsletter subscription is confirmed.",
    already: "Your newsletter subscription is already confirmed.",
    invalid: "This link is invalid or has expired. Please sign up again on the homepage.",
    error: "Something went wrong. Please try again later.",
  },
} as const;

export const UNSUB_PAGE = {
  de: {
    title: "Newsletter abmelden",
    intro: "Möchtest du den KlimaKarma-Newsletter abbestellen? Das betrifft nur den Newsletter, nicht die Warteliste.",
    button: "Newsletter abmelden",
    wait: "Bitte warten…",
    unsubscribed: "Du bist vom KlimaKarma-Newsletter abgemeldet. Eine Anmeldung zur Warteliste bleibt davon unberührt.",
    already: "Du bist bereits vom Newsletter abgemeldet.",
    invalid: "Dieser Abmeldelink ist ungültig. Schreib uns an team@klimakarma.app, dann melden wir dich ab.",
    error: "Das hat gerade nicht geklappt. Bitte versuche es später noch einmal.",
  },
  en: {
    title: "Unsubscribe from newsletter",
    intro: "Would you like to unsubscribe from the KlimaKarma newsletter? This only affects the newsletter, not the waitlist.",
    button: "Unsubscribe",
    wait: "Please wait…",
    unsubscribed: "You have been unsubscribed from the KlimaKarma newsletter. A waitlist signup is not affected.",
    already: "You are already unsubscribed from the newsletter.",
    invalid: "This unsubscribe link is invalid. Email us at team@klimakarma.app and we will unsubscribe you.",
    error: "Something went wrong. Please try again later.",
  },
} as const;
