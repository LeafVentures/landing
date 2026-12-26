"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { absenderAus, innerhalbDerGrenze } from "@/shared/formular";
import { gruppen } from "@/shared/gruppen";
import { sendeMail } from "@/shared/mail";
import { marke } from "@/shared/marke";
import { sendeAnWiki } from "@/shared/wiki";
import { leseAngaben, pruefe, type Angaben, type Feldfehler, type Formularart } from "./pruefung";

export type Stand = {
  gesendet: boolean;
  angaben?: Angaben;
  feldfehler?: Feldfehler;
  /** Betrifft das ganze Formular, nicht ein Feld. */
  meldung?: string;
};

/** Erst ans Wiki, dann E-Mail an das Team. Kommt eins von beiden an, ist die Anfrage da. */
export async function sendeAnfrage(_vorher: Stand, formular: FormData): Promise<Stand> {
  const gruppe = gruppen.find((g) => g.adresse === `/${formular.get("gruppe")}` && g.fertig);
  const art = gruppe && gruppe.formularart !== "warteliste" ? gruppe.formularart : undefined;
  const angaben = art && leseAngaben(formular, art);
  const abgelehnt = (meldung: string): Stand => ({ gesendet: false, angaben, meldung });
  const ausweg = `Schreib uns bitte an ${marke.kontakt}.`;

  // `zusatz` ist für Menschen unsichtbar; ausgefüllt wird es nur von Programmen.
  if (!gruppe || !art || !angaben || formular.get("zusatz")) return abgelehnt(`Deine Anfrage ließ sich nicht senden. ${ausweg}`);

  const feldfehler = pruefe(angaben, art);
  if (Object.keys(feldfehler).length > 0) return { gesendet: false, angaben, feldfehler };

  if (!innerhalbDerGrenze(absenderAus(await headers()))) {
    return abgelehnt(`Von deinem Anschluss kamen gerade zu viele Anfragen. Versuch es in zehn Minuten noch einmal. Eilt es? ${ausweg}`);
  }

  const id = randomUUID();
  const imWiki = await gelingt(`Anfrage ${id} nicht im Wiki gespeichert`, () =>
    sendeAnWiki("anfragen", { ...angaben, telefon: angaben.telefon || undefined, id, gruppe: gruppe.adresse.slice(1) }),
  );
  const perMail = await gelingt(`E-Mail zur Anfrage ${id} nicht versendet`, () =>
    benachrichtigeTeam(gruppe.titel, art, angaben, imWiki),
  );
  if (!imWiki && !perMail) {
    return abgelehnt(`Deine Anfrage ist leider nicht angekommen. Versuch es bitte noch einmal. Klappt es nicht? ${ausweg}`);
  }
  return { gesendet: true };
}

/** Schreibt einen Fehler ins Log, statt ihn zu werfen. */
async function gelingt(meldung: string, schritt: () => Promise<void>): Promise<boolean> {
  try {
    await schritt();
    return true;
  } catch (fehler) {
    console.error(meldung, fehler);
    return false;
  }
}

function benachrichtigeTeam(gruppe: string, art: Formularart, angaben: Angaben, imWiki: boolean): Promise<void> {
  return sendeMail({
    an: marke.kontakt,
    antwortAn: angaben.email,
    betreff: `Neue Anfrage (${gruppe}): ${art === "laden" ? angaben.laden : angaben.firma}`,
    text: [
      ...(imWiki ? [] : ["Achtung: nicht im Wiki gespeichert. Diese E-Mail ist der einzige Beleg der Anfrage.", ""]),
      `Gruppe: ${gruppe}`,
      `Name: ${angaben.name}`,
      ...(art === "laden"
        ? [
            `Laden: ${angaben.laden}`,
            `Ort: ${angaben.ort}`,
            `E-Mail: ${angaben.email}`,
            `Telefon: ${angaben.telefon || "nicht angegeben"}`,
          ]
        : [`Firma: ${angaben.firma}`, `E-Mail: ${angaben.email}`, "", "Nachricht:", angaben.nachricht]),
    ].join("\n"),
  });
}
