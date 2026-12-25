export type Gruppe = {
  /** Unterseite der Gruppe; ohne `/` zugleich ihre Kennung in der Datenbank. */
  adresse: `/${string}`;
  titel: string;
  kurztext: string;
  formularart: "laden" | "gespraech" | "warteliste";
  position: number;
  /** Erst mit fertiger Unterseite wird die Gruppe zum Einstieg. */
  fertig: boolean;
};

/** Die zentrale Liste der fünf Gruppen. Startseite, Menü und Formulare lesen daraus. */
export const gruppen: Gruppe[] = [
  {
    adresse: "/cafes",
    titel: "Cafés und Gastro",
    kurztext: "Gewinne Stammgäste mit einer digitalen Stempelkarte. Die Belohnung bestimmst du.",
    formularart: "laden",
    position: 1,
    fertig: true,
  },
  {
    adresse: "/laeden",
    titel: "Kleine Läden",
    kurztext: "Kunden finden dich, weil du grüne Produkte hast.",
    formularart: "laden",
    position: 2,
    fertig: false,
  },
  {
    adresse: "/ketten",
    titel: "Ketten",
    kurztext: "Grüne Einkäufe belohnen, gemeinsam planen.",
    formularart: "gespraech",
    position: 3,
    fertig: false,
  },
  {
    adresse: "/marken",
    titel: "Marken",
    kurztext: "Grüne Produkte dort sichtbar machen, wo gekauft wird.",
    formularart: "gespraech",
    position: 4,
    fertig: false,
  },
  {
    adresse: "/nutzer",
    titel: "Nutzer",
    kurztext: "Grün einkaufen und dafür belohnt werden.",
    formularart: "warteliste",
    position: 5,
    fertig: false,
  },
];

/** Sichtbare Gruppen in der Reihenfolge ihrer Position. */
export function einstiege(liste: Gruppe[] = gruppen): Gruppe[] {
  return liste.filter((gruppe) => gruppe.fertig).sort((a, b) => a.position - b.position);
}
