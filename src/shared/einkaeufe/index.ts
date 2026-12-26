import type { Motiv } from "@/shared/gestaltung/zeichnung";

/** Beispiele für Einkäufe, die belohnt werden. Startseite und Unterseite für Nutzer lesen daraus. */
export const einkaeufe: { titel: string; text: string; motiv: Motiv }[] = [
  { titel: "Im Café", text: "Der Haferdrink im Kaffee, das pflanzliche Gericht oder der Becher, den du zurückbringst.", motiv: "tasse" },
  { titel: "Beim Lebensmittelkauf", text: "Bio, aus der Region oder ohne Verpackung.", motiv: "korb" },
  { titel: "Im Laden um die Ecke", text: "Gebraucht statt neu, repariert statt weggeworfen oder zum Nachfüllen.", motiv: "buegel" },
];
