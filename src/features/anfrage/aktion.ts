"use server";

import { headers } from "next/headers";
import { datenbank } from "@/shared/datenbank";
import { absenderAus, innerhalbDerGrenze } from "@/shared/formular";
import { gruppen } from "@/shared/gruppen";
import { sendeMail } from "@/shared/mail";
import { marke } from "@/shared/marke";
import { leseAngaben, pruefe, type Angaben, type Feldfehler } from "./pruefung";

export type Stand = {
  gesendet: boolean;
  angaben?: Angaben;
  feldfehler?: Feldfehler;
  /** Betrifft das ganze Formular, nicht ein Feld. */
  meldung?: string;
};

/** Erst speichern, dann E-Mail an das Team: Scheitert die E-Mail, ist die Anfrage trotzdem da. */
export async function sendeAnfrage(_vorher: Stand, formular: FormData): Promise<Stand> {
  const angaben = leseAngaben(formular);
  const abgelehnt = (meldung: string): Stand => ({ gesendet: false, angaben, meldung });
  const ausweg = `Schreib uns bitte an ${marke.kontakt}.`;

  const gruppe = gruppen.find((g) => g.adresse === `/${formular.get("gruppe")}` && g.formularart === "laden" && g.fertig);
  // `zusatz` ist für Menschen unsichtbar; ausgefüllt wird es nur von Programmen.
  if (!gruppe || formular.get("zusatz")) return abgelehnt(`Deine Anfrage ließ sich nicht senden. ${ausweg}`);

  const feldfehler = pruefe(angaben);
  if (Object.keys(feldfehler).length > 0) return { gesendet: false, angaben, feldfehler };

  if (!innerhalbDerGrenze(absenderAus(await headers()))) {
    return abgelehnt(`Von deinem Anschluss kamen gerade zu viele Anfragen. Versuch es in zehn Minuten noch einmal. Eilt es? ${ausweg}`);
  }

  let id: string;
  try {
    const anfrage = await datenbank().anfrage.create({
      data: { ...angaben, telefon: angaben.telefon || null, gruppe: gruppe.adresse.slice(1) },
    });
    id = anfrage.id;
  } catch (fehler) {
    console.error("Anfrage nicht gespeichert", fehler);
    return abgelehnt(`Wir konnten deine Anfrage nicht speichern. Versuch es bitte noch einmal. Klappt es nicht? ${ausweg}`);
  }

  await benachrichtigeTeam(id, gruppe.titel, angaben);
  return { gesendet: true };
}

/** Wirft nie: Die Anfrage ist schon gespeichert, der Absender muss nichts mehr tun. */
async function benachrichtigeTeam(id: string, gruppe: string, angaben: Angaben): Promise<void> {
  let ergebnis: { mailVersendetAm: Date } | { mailFehler: string };
  try {
    await sendeMail({
      an: marke.kontakt,
      antwortAn: angaben.email,
      betreff: `Neue Anfrage (${gruppe}): ${angaben.laden}`,
      text: [
        `Gruppe: ${gruppe}`,
        `Name: ${angaben.name}`,
        `Laden: ${angaben.laden}`,
        `Ort: ${angaben.ort}`,
        `E-Mail: ${angaben.email}`,
        `Telefon: ${angaben.telefon || "nicht angegeben"}`,
      ].join("\n"),
    });
    ergebnis = { mailVersendetAm: new Date() };
  } catch (fehler) {
    console.error(`E-Mail zur Anfrage ${id} nicht versendet`, fehler);
    ergebnis = { mailFehler: String(fehler) };
  }
  try {
    await datenbank().anfrage.update({ where: { id }, data: ergebnis });
  } catch (fehler) {
    console.error(`Mailstatus der Anfrage ${id} nicht gespeichert`, fehler);
  }
}
