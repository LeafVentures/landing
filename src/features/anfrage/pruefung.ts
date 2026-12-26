import { istEmailAdresse } from "@/shared/formular";

/** Felder je Formularart, in der Reihenfolge des Formulars. */
export const felder = {
  laden: ["name", "laden", "ort", "email", "telefon"],
  gespraech: ["name", "firma", "email", "nachricht"],
} as const;
export type Formularart = keyof typeof felder;
export type Feld = (typeof felder)[Formularart][number];
/** Enthält nur die Felder der eigenen Formularart. */
export type Angaben = Partial<Record<Feld, string>>;
export type Feldfehler = Partial<Record<Feld, string>>;

const fehlt: Feldfehler = {
  name: "Bitte gib deinen Namen an.",
  laden: "Bitte gib den Namen des Ladens an.",
  ort: "Bitte gib den Ort an.",
  firma: "Bitte gib den Namen der Firma an.",
  email: "Bitte gib deine E-Mail-Adresse an.",
  nachricht: "Bitte schreib uns kurz, worum es geht.",
};

export const maxLaenge = (feld: Feld) => (feld === "nachricht" ? 2000 : 200);

/** Nur die Nachricht ist mehrzeilig; in allen anderen Feldern werden Umbrüche zu Leerzeichen. */
export function leseAngaben(formular: FormData, art: Formularart): Angaben {
  const angaben: Angaben = {};
  for (const feld of felder[art]) {
    const wert = String(formular.get(feld) ?? "");
    angaben[feld] = (feld === "nachricht" ? wert.replace(/\r\n?/g, "\n") : wert.replace(/\s+/g, " ")).trim();
  }
  return angaben;
}

export function pruefe(angaben: Angaben, art: Formularart): Feldfehler {
  const fehler: Feldfehler = {};
  for (const feld of felder[art]) {
    const wert = angaben[feld] ?? "";
    if (!wert && fehlt[feld]) fehler[feld] = fehlt[feld];
    else if (wert.length > maxLaenge(feld)) fehler[feld] = `Bitte kürze auf höchstens ${maxLaenge(feld)} Zeichen.`;
  }
  if (!fehler.email && !istEmailAdresse(angaben.email ?? "")) {
    const beispiel = art === "laden" ? "name@laden.de" : "name@firma.de";
    fehler.email = `Bitte gib eine vollständige E-Mail-Adresse an, zum Beispiel ${beispiel}.`;
  }
  return fehler;
}
