"use server";

import { hashVon } from "@/shared/double-opt-in";
import { frageWiki } from "@/shared/wiki";

export type Abmeldestand = "bereit" | "abgemeldet" | "ungueltig" | "gescheitert";

/** Der Link aus der E-Mail genügt, ein Login gibt es nicht. */
export async function meldeAb(_vorher: Abmeldestand, formular: FormData): Promise<Abmeldestand> {
  try {
    const linkHash = hashVon(String(formular.get("t") ?? ""));
    return (await frageWiki<{ stand: "abgemeldet" | "ungueltig" }>("newsletter/abmelden", { linkHash })).stand;
  } catch (fehler) {
    console.error("Newsletter nicht abgemeldet", fehler);
    return "gescheitert";
  }
}
