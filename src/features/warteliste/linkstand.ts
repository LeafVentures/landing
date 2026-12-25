import { frageWiki } from "@/shared/wiki";
import { hashVon } from "./link";

export type Linkstand = "offen" | "bestaetigt" | "ungueltig" | "gestoert";

/** Liest nur. Abgelaufen und falsch sind dasselbe: In beiden Fällen hilft nur eine neue Anmeldung. */
export async function linkstand(token: string): Promise<Linkstand> {
  if (!token) return "ungueltig";
  try {
    return (await frageWiki<{ stand: Linkstand }>("warteliste/link", { linkHash: hashVon(token) })).stand;
  } catch (fehler) {
    console.error("Bestätigungslink nicht geprüft", fehler);
    return "gestoert";
  }
}
