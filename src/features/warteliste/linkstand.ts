import { datenbank } from "@/shared/datenbank";
import { hashVon } from "./link";

export type Linkstand = "offen" | "bestaetigt" | "ungueltig" | "gestoert";

/** Liest nur. Abgelaufen und falsch sind dasselbe: In beiden Fällen hilft nur eine neue Anmeldung. */
export async function linkstand(token: string): Promise<Linkstand> {
  if (!token) return "ungueltig";
  try {
    const eintrag = await datenbank().wartelisteneintrag.findUnique({ where: { linkHash: hashVon(token) } });
    if (eintrag?.status === "bestaetigt") return "bestaetigt";
    return eintrag?.linkLaeuftAb && eintrag.linkLaeuftAb > new Date() ? "offen" : "ungueltig";
  } catch (fehler) {
    console.error("Bestätigungslink nicht geprüft", fehler);
    return "gestoert";
  }
}
