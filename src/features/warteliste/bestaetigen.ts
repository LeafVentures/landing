"use server";

import { redirect } from "next/navigation";
import { frageWiki } from "@/shared/wiki";
import { hashVon } from "./link";

/** Löst den Link ein. Danach zeigt `/bestaetigen` den neuen Stand, das geht auch ohne JavaScript. */
export async function bestaetige(formular: FormData): Promise<void> {
  const token = String(formular.get("t") ?? "");
  const ziel = new URLSearchParams({ t: token });
  try {
    await frageWiki("warteliste/bestaetigen", { linkHash: hashVon(token) });
  } catch (fehler) {
    console.error("Anmeldung zur Warteliste nicht bestätigt", fehler);
    ziel.set("gescheitert", "1");
  }
  redirect(`/bestaetigen?${ziel}`);
}
