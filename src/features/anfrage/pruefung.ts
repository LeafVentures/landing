import { istEmailAdresse } from "@/shared/formular";

export const felder = ["name", "laden", "ort", "email", "telefon"] as const;
export type Feld = (typeof felder)[number];
export type Angaben = Record<Feld, string>;
export type Feldfehler = Partial<Record<Feld, string>>;

const fehlt: Feldfehler = {
  name: "Bitte gib deinen Namen an.",
  laden: "Bitte gib den Namen des Ladens an.",
  ort: "Bitte gib den Ort an.",
  email: "Bitte gib deine E-Mail-Adresse an.",
};
export const MAX_LAENGE = 200;

/** Alle Felder sind einzeilig, darum werden Umbrüche zu Leerzeichen. */
export function leseAngaben(formular: FormData): Angaben {
  const lies = (feld: Feld) => String(formular.get(feld) ?? "").replace(/\s+/g, " ").trim();
  return { name: lies("name"), laden: lies("laden"), ort: lies("ort"), email: lies("email"), telefon: lies("telefon") };
}

export function pruefe(angaben: Angaben): Feldfehler {
  const fehler: Feldfehler = {};
  for (const feld of felder) {
    if (!angaben[feld] && fehlt[feld]) fehler[feld] = fehlt[feld];
    else if (angaben[feld].length > MAX_LAENGE) fehler[feld] = `Bitte kürze auf höchstens ${MAX_LAENGE} Zeichen.`;
  }
  if (!fehler.email && !istEmailAdresse(angaben.email)) {
    fehler.email = "Bitte gib eine vollständige E-Mail-Adresse an, zum Beispiel name@laden.de.";
  }
  return fehler;
}
