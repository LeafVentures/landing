import { randomUUID } from "node:crypto";
import { sendeMail } from "@/shared/mail";
import { marke, seitenAdresse } from "@/shared/marke";
import { frageWiki, sendeAnWiki, WikiFehler } from "@/shared/wiki";
import { hashVon, LINK_GILT_STUNDEN, neuesToken } from "./link";

/** Zwei getrennte Listen im Wiki. Wer sich in eine einträgt, steht nicht in der anderen. */
export type Liste = "warteliste" | "newsletter";

type Anmeldung = { email: string; einwilligung: { version: string; text: string } } & Record<string, unknown>;
type Text = { betreff: string; zeilen: string[] };
type Texte = { bestaetigen: (token: string) => Text; schonDabei: () => Text };

/** Welche E-Mail das Wiki verlangt. `keine`: Die Adresse bekam gerade erst eine. */
type Antwort = { mail: "bestaetigen" | "schon_dabei" | "keine" };

/**
 * Meldet die Adresse beim Wiki an und verschickt die E-Mail, die es verlangt. Kehrt für neue, wartende und bestätigte
 * Adressen gleich zurück, damit niemand erfährt, wer auf der Liste steht. Wirft, wenn Wiki oder Versand ausfällt.
 */
export async function meldeAn(liste: Liste, anmeldung: Anmeldung, texte: Texte): Promise<void> {
  const id = randomUUID();
  const token = neuesToken();
  try {
    const { mail } = await frageWiki<Antwort>(liste, {
      ...anmeldung,
      id,
      linkHash: hashVon(token),
      linkLaeuftAb: new Date(Date.now() + LINK_GILT_STUNDEN * 3_600_000).toISOString(),
    });
    if (mail === "bestaetigen") await verschicke(anmeldung.email, texte.bestaetigen(token));
    if (mail === "schon_dabei") await verschicke(anmeldung.email, texte.schonDabei());
  } catch (fehler) {
    // Abgelehnte Angaben hat das Wiki nicht gespeichert.
    if (!istAbgelehnt(fehler)) await nimmZurueck(liste, id);
    throw fehler;
  }
}

/** Das Wiki hält die Angaben für ungültig. */
export const istAbgelehnt = (fehler: unknown): boolean => fehler instanceof WikiFehler && fehler.status === 422;

/** Es ging keine E-Mail raus: Im Wiki gilt wieder der Stand davor, und ein neuer Versuch geht sofort. */
async function nimmZurueck(liste: Liste, id: string): Promise<void> {
  try {
    await sendeAnWiki(`${liste}/versand-gescheitert`, { id });
  } catch (fehler) {
    console.error(`Anmeldung ${id} nicht zurückgenommen (${liste})`, fehler);
  }
}

function verschicke(an: string, { betreff, zeilen }: Text): Promise<void> {
  const fuss = ["", "--", marke.name, `Datenschutz: ${seitenAdresse()}/datenschutz/website`, `Impressum: ${seitenAdresse()}/impressum`];
  return sendeMail({ an, betreff, text: [...zeilen, ...fuss].join("\n") });
}
