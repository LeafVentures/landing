import { hashVon, LINK_GILT_STUNDEN, meldeAn, neuesToken } from "@/shared/double-opt-in";
import { marke, seitenAdresse } from "@/shared/marke";
import { einwilligung } from "./einwilligung";

/** Jede E-Mail trägt einen eigenen Abmeldelink. Das Wiki kennt nur seinen Hash. */
export async function bestelle(email: string): Promise<void> {
  const abmeldeToken = neuesToken();
  const abmelden = `Newsletter abmelden: ${seitenAdresse()}/newsletter/abmelden?t=${abmeldeToken}`;
  await meldeAn(
    "newsletter",
    // Das Formular ist deutsch. Englisch kennt das Wiki von alten Einträgen.
    { email, sprache: "de", einwilligung, abmeldeLinkHash: hashVon(abmeldeToken) },
    { bestaetigen: (token) => bitteBestaetigen(token, abmelden), schonDabei: () => schonDabei(abmelden) },
  );
}

const bitteBestaetigen = (token: string, abmelden: string) => ({
  betreff: `Bitte bestätige den Newsletter von ${marke.name}`,
  zeilen: [
    "Hallo,",
    "",
    `jemand, hoffentlich du, hat für diese E-Mail-Adresse den Newsletter von ${marke.name} bestellt.`,
    "",
    "Öffne diesen Link und bestätige dort deine Bestellung:",
    `${seitenAdresse()}/newsletter/bestaetigen?t=${token}`,
    "",
    `Der Link gilt ${LINK_GILT_STUNDEN} Stunden.`,
    "",
    "Warst du das nicht? Dann ignorier diese E-Mail. Ohne Bestätigung bekommst du keinen Newsletter.",
    "",
    abmelden,
  ],
});

const schonDabei = (abmelden: string) => ({
  betreff: `Du bekommst den Newsletter von ${marke.name} schon`,
  zeilen: [
    "Hallo,",
    "",
    `jemand, hoffentlich du, hat diese E-Mail-Adresse noch einmal eingetragen. Du bekommst den Newsletter schon und musst nichts weiter tun.`,
    "",
    "Möchtest du ihn nicht mehr? Hier kannst du ihn abbestellen.",
    abmelden,
  ],
});
