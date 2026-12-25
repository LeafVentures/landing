"use server";

import { redirect } from "next/navigation";
import { datenbank } from "@/shared/datenbank";
import { hashVon } from "./link";

/** Löst den Link ein. Danach zeigt `/bestaetigen` den neuen Stand, das geht auch ohne JavaScript. */
export async function bestaetige(formular: FormData): Promise<void> {
  const token = String(formular.get("t") ?? "");
  try {
    await datenbank().wartelisteneintrag.updateMany({
      where: { linkHash: hashVon(token), status: { not: "bestaetigt" }, linkLaeuftAb: { gt: new Date() } },
      data: { status: "bestaetigt", bestaetigtAm: new Date() },
    });
  } catch (fehler) {
    console.error("Anmeldung zur Warteliste nicht bestätigt", fehler);
  }
  redirect(`/bestaetigen?t=${encodeURIComponent(token)}`);
}
