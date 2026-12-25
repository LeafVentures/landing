"use server";

import { headers } from "next/headers";
import { absenderAus, innerhalbDerGrenze, istEmailAdresse } from "@/shared/formular";
import { marke } from "@/shared/marke";
import { istAbgelehnt, trageEin } from "./eintragen";

type Angaben = { email: string; plz: string };

export type Stand = {
  gesendet: boolean;
  angaben?: Angaben;
  feldfehler?: Partial<Angaben>;
  /** Betrifft das ganze Formular, nicht ein Feld. */
  meldung?: string;
};

export async function aufDieWarteliste(_vorher: Stand, formular: FormData): Promise<Stand> {
  const lies = (feld: string) => String(formular.get(feld) ?? "").trim();
  const angaben = { email: lies("email"), plz: lies("plz") };
  const abgelehnt = (meldung: string): Stand => ({ gesendet: false, angaben, meldung });
  const ausweg = `Schreib uns bitte an ${marke.kontakt}.`;

  // `zusatz` ist für Menschen unsichtbar; ausgefüllt wird es nur von Programmen.
  if (formular.get("zusatz")) return abgelehnt(`Deine Anmeldung ließ sich nicht senden. ${ausweg}`);

  const feldfehler: Partial<Angaben> = {};
  if (!angaben.email) feldfehler.email = "Bitte gib deine E-Mail-Adresse an.";
  else if (angaben.email.length > 254 || !istEmailAdresse(angaben.email)) {
    feldfehler.email = "Bitte gib eine vollständige E-Mail-Adresse an, zum Beispiel name@beispiel.de.";
  }
  if (angaben.plz && !/^\d{5}$/.test(angaben.plz)) {
    feldfehler.plz = "Eine Postleitzahl hat fünf Ziffern. Du kannst das Feld auch leer lassen.";
  }
  if (Object.keys(feldfehler).length > 0) return { gesendet: false, angaben, feldfehler };

  // Eigener Zähler: Eine Anmeldung verbraucht keine Anfrage eines Ladens am selben Anschluss.
  if (!innerhalbDerGrenze(`warteliste ${absenderAus(await headers())}`)) {
    return abgelehnt(`Von deinem Anschluss kamen gerade zu viele Anmeldungen. Versuch es in zehn Minuten noch einmal. Eilt es? ${ausweg}`);
  }

  try {
    await trageEin(angaben.email.toLowerCase(), angaben.plz || null);
  } catch (fehler) {
    // Das Wiki prüft Adressen strenger, zum Beispiel ohne Umlaute. Alle anderen Angaben kommen von hier oder sind geprüft.
    if (istAbgelehnt(fehler)) {
      console.error("Das Wiki lehnt eine Anmeldung zur Warteliste ab", fehler);
      return { gesendet: false, angaben, feldfehler: { email: "Diese E-Mail-Adresse können wir nicht annehmen. Bitte prüfe sie oder nimm eine andere." } };
    }
    console.error("Anmeldung zur Warteliste gescheitert", fehler);
    return abgelehnt(`Wir konnten dir gerade keine E-Mail schicken, darum bist du noch nicht eingetragen. Versuch es bitte noch einmal. Klappt es nicht? ${ausweg}`);
  }
  return { gesendet: true };
}
