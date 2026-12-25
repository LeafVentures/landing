export { absenderAus, innerhalbDerGrenze } from "./grenze";

export const istEmailAdresse = (text: string): boolean => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>.]{2,}$/.test(text);

/** Meldung für ein Feld, in das Besucher ihre eigene Adresse eintragen, oder `undefined`, wenn sie passt. */
export function emailFehler(email: string): string | undefined {
  if (!email) return "Bitte gib deine E-Mail-Adresse an.";
  if (email.length > 254 || !istEmailAdresse(email)) {
    return "Bitte gib eine vollständige E-Mail-Adresse an, zum Beispiel name@beispiel.de.";
  }
}
