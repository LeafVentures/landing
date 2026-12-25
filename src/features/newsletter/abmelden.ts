"use server";

import { loeseAbmeldelinkEin } from "./abmeldelink";

export type Abmeldestand = "bereit" | "abgemeldet" | "ungueltig" | "gescheitert";

/** Der Link aus der E-Mail genügt, ein Login gibt es nicht. */
export async function meldeAb(_vorher: Abmeldestand, formular: FormData): Promise<Abmeldestand> {
  try {
    return await loeseAbmeldelinkEin(String(formular.get("t") ?? ""));
  } catch (fehler) {
    console.error("Newsletter nicht abgemeldet", fehler);
    return "gescheitert";
  }
}
