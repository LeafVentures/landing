"use server";

import { headers } from "next/headers";
import { istAbgelehnt } from "@/shared/double-opt-in";
import { absenderAus, emailFehler, innerhalbDerGrenze } from "@/shared/formular";
import { marke } from "@/shared/marke";
import { bestelle } from "./bestellen";

export type Stand = {
  gesendet: boolean;
  email?: string;
  feldfehler?: string;
  /** Betrifft das ganze Formular, nicht das Feld. */
  meldung?: string;
};

export async function newsletterBestellen(_vorher: Stand, formular: FormData): Promise<Stand> {
  const email = String(formular.get("email") ?? "").trim();
  const abgelehnt = (meldung: string): Stand => ({ gesendet: false, email, meldung });
  const ausweg = `Schreib uns bitte an ${marke.kontakt}.`;

  // `zusatz` ist für Menschen unsichtbar; ausgefüllt wird es nur von Programmen.
  if (formular.get("zusatz")) return abgelehnt(`Deine Bestellung ließ sich nicht senden. ${ausweg}`);

  const feldfehler = emailFehler(email);
  if (feldfehler) return { gesendet: false, email, feldfehler };

  // Eigener Zähler: Eine Bestellung verbraucht keine Anmeldung zur Warteliste am selben Anschluss.
  if (!innerhalbDerGrenze(`newsletter ${absenderAus(await headers())}`)) {
    return abgelehnt(`Von deinem Anschluss kamen gerade zu viele Bestellungen. Versuch es in zehn Minuten noch einmal. Eilt es? ${ausweg}`);
  }

  try {
    await bestelle(email.toLowerCase());
  } catch (fehler) {
    // Das Wiki prüft Adressen strenger, zum Beispiel ohne Umlaute.
    if (istAbgelehnt(fehler)) {
      console.error("Das Wiki lehnt eine Bestellung des Newsletters ab", fehler);
      return { gesendet: false, email, feldfehler: "Diese E-Mail-Adresse können wir nicht annehmen. Bitte prüfe sie oder nimm eine andere." };
    }
    console.error("Bestellung des Newsletters gescheitert", fehler);
    return abgelehnt(`Wir konnten dir gerade keine E-Mail schicken, darum ist der Newsletter noch nicht bestellt. Versuch es bitte noch einmal. Klappt es nicht? ${ausweg}`);
  }
  return { gesendet: true };
}
