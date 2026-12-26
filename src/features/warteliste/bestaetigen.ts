"use server";

import { loeseEin } from "@/shared/double-opt-in";

export async function bestaetige(formular: FormData): Promise<void> {
  await loeseEin("warteliste", "/bestaetigen", formular);
}
