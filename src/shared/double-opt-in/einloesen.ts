import { redirect } from "next/navigation";
import { frageWiki } from "@/shared/wiki";
import type { Liste } from "./anmelden";
import { hashVon } from "./link";

export type Linkstand = "offen" | "bestaetigt" | "ungueltig" | "gestoert";

/** Liest nur. Abgelaufen und falsch sind dasselbe: In beiden Fällen hilft nur eine neue Anmeldung. */
export async function linkstand(liste: Liste, token: string): Promise<Linkstand> {
  if (!token) return "ungueltig";
  try {
    return (await frageWiki<{ stand: Linkstand }>(`${liste}/link`, { linkHash: hashVon(token) })).stand;
  } catch (fehler) {
    console.error(`Bestätigungslink nicht geprüft (${liste})`, fehler);
    return "gestoert";
  }
}

/** Löst den Bestätigungslink ein. Danach zeigt `seite` den neuen Stand, das geht auch ohne JavaScript. */
export async function loeseEin(liste: Liste, seite: string, formular: FormData): Promise<never> {
  const token = String(formular.get("t") ?? "");
  const ziel = new URLSearchParams({ t: token });
  try {
    await frageWiki(`${liste}/bestaetigen`, { linkHash: hashVon(token) });
  } catch (fehler) {
    console.error(`Anmeldung nicht bestätigt (${liste})`, fehler);
    ziel.set("gescheitert", "1");
  }
  redirect(`${seite}?${ziel}`);
}
