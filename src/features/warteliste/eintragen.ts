import { LINK_GILT_STUNDEN, meldeAn } from "@/shared/double-opt-in";
import { marke, seitenAdresse } from "@/shared/marke";
import { einwilligung } from "./einwilligung";

export const trageEin = (email: string, plz: string | null): Promise<void> =>
  meldeAn("warteliste", { email, ...(plz && { plz }), einwilligung }, { bestaetigen: bitteBestaetigen, schonDabei });

const bitteBestaetigen = (token: string) => ({
  betreff: `Bitte bestätige deine Anmeldung zur Warteliste von ${marke.name}`,
  zeilen: [
    "Hallo,",
    "",
    `jemand, hoffentlich du, hat diese E-Mail-Adresse auf der Warteliste von ${marke.name} eingetragen.`,
    "",
    "Öffne diesen Link und bestätige dort deine Anmeldung:",
    `${seitenAdresse()}/bestaetigen?t=${token}`,
    "",
    `Der Link gilt ${LINK_GILT_STUNDEN} Stunden. Danach schreiben wir dir erst wieder, wenn ${marke.name} startet.`,
    "",
    "Warst du das nicht? Dann ignorier diese E-Mail. Ohne Bestätigung stehst du nicht auf der Warteliste.",
  ],
});

const schonDabei = () => ({
  betreff: `Du stehst schon auf der Warteliste von ${marke.name}`,
  zeilen: [
    "Hallo,",
    "",
    `jemand, hoffentlich du, hat diese E-Mail-Adresse noch einmal eingetragen. Du stehst schon auf der Warteliste von ${marke.name} und musst nichts weiter tun.`,
    "",
    `Möchtest du nicht mehr dabei sein? Schreib uns an ${marke.kontakt}.`,
  ],
});
