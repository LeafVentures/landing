import { randomUUID } from "node:crypto";
import { sendeMail } from "@/shared/mail";
import { marke, seitenAdresse } from "@/shared/marke";
import { frageWiki, sendeAnWiki, WikiFehler } from "@/shared/wiki";
import { einwilligung } from "./einwilligung";
import { hashVon, LINK_GILT_STUNDEN, neuesToken } from "./link";

/** Welche E-Mail das Wiki verlangt. `keine`: Die Adresse bekam gerade erst eine. */
type Antwort = { mail: "bestaetigen" | "schon_dabei" | "keine" };

/**
 * Meldet die Adresse beim Wiki an und verschickt die E-Mail, die es verlangt. Kehrt für neue, wartende und bestätigte
 * Adressen gleich zurück, damit niemand erfährt, wer auf der Warteliste steht. Wirft, wenn Wiki oder Versand ausfällt.
 */
export async function trageEin(email: string, plz: string | null): Promise<void> {
  const id = randomUUID();
  const token = neuesToken();
  try {
    const { mail } = await frageWiki<Antwort>("warteliste", {
      id,
      email,
      ...(plz && { plz }),
      einwilligung,
      linkHash: hashVon(token),
      linkLaeuftAb: new Date(Date.now() + LINK_GILT_STUNDEN * 3_600_000).toISOString(),
    });
    if (mail === "bestaetigen") await sendeMail(bitteBestaetigen(email, token));
    if (mail === "schon_dabei") await sendeMail(schonDabei(email));
  } catch (fehler) {
    // Abgelehnte Angaben hat das Wiki nicht gespeichert.
    if (!istAbgelehnt(fehler)) await nimmZurueck(id);
    throw fehler;
  }
}

/** Das Wiki hält die Angaben für ungültig. */
export const istAbgelehnt = (fehler: unknown): boolean => fehler instanceof WikiFehler && fehler.status === 422;

/** Es ging keine E-Mail raus: Im Wiki gilt wieder der Stand davor, und ein neuer Versuch geht sofort. */
async function nimmZurueck(id: string): Promise<void> {
  try {
    await sendeAnWiki("warteliste/versand-gescheitert", { id });
  } catch (fehler) {
    console.error(`Anmeldung ${id} zur Warteliste nicht zurückgenommen`, fehler);
  }
}

const fuss = () => ["", "--", marke.name, `Datenschutz: ${seitenAdresse()}/datenschutz/website`, `Impressum: ${seitenAdresse()}/impressum`];

const bitteBestaetigen = (an: string, token: string) => ({
  an,
  betreff: `Bitte bestätige deine Anmeldung zur Warteliste von ${marke.name}`,
  text: [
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
    ...fuss(),
  ].join("\n"),
});

const schonDabei = (an: string) => ({
  an,
  betreff: `Du stehst schon auf der Warteliste von ${marke.name}`,
  text: [
    "Hallo,",
    "",
    `jemand, hoffentlich du, hat diese E-Mail-Adresse noch einmal eingetragen. Du stehst schon auf der Warteliste von ${marke.name} und musst nichts weiter tun.`,
    "",
    `Möchtest du nicht mehr dabei sein? Schreib uns an ${marke.kontakt}.`,
    ...fuss(),
  ].join("\n"),
});
