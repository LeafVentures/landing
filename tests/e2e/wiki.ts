import type { APIRequestContext } from "@playwright/test";

/** Anfragen mit dieser E-Mail-Adresse, die der Test-Empfänger nach API-Vertrag angenommen hat. */
export async function imWiki(request: APIRequestContext, email: string): Promise<Record<string, string>[]> {
  return (await request.get(`${process.env.WIKI_URL}/empfangen`, { params: { email } })).json();
}

export type Liste = "warteliste" | "newsletter";

export type Eintrag = {
  email: string;
  status: "offen" | "bestaetigt" | "abgemeldet" | "ohne_double_opt_in";
  plz?: string;
  sprache?: "de" | "en";
  einwilligung?: { version: string; text: string };
  linkHash?: string;
  linkLaeuftAb?: string;
  letzteMailAm: number;
  /** Nur im Test: Bestätigen und Abmelden scheitern mit 500. */
  gestoert?: boolean;
};

const adresse = (liste: Liste) => `${process.env.WIKI_URL}/empfangen/${liste}`;

/** Einträge der Liste mit dieser E-Mail-Adresse, wie der Test-Empfänger sie nach API-Vertrag führt. */
async function eintraege(request: APIRequestContext, liste: Liste, email: string): Promise<Eintrag[]> {
  return (await request.get(adresse(liste), { params: { email } })).json();
}

export const aufDerWarteliste = (request: APIRequestContext, email: string) => eintraege(request, "warteliste", email);
export const imNewsletter = (request: APIRequestContext, email: string) => eintraege(request, "newsletter", email);

/** Ändert einen Eintrag im Test-Empfänger oder legt ihn an, zum Beispiel mit abgelaufenem Link. */
export async function stelleEintrag(
  request: APIRequestContext,
  email: string,
  data: Partial<Eintrag>,
  liste: Liste = "warteliste",
): Promise<void> {
  await request.patch(adresse(liste), { params: { email }, data });
}

/** Die nächste Anmeldung dieser Adresse kommt im Test-Empfänger an, aber seine Antwort geht verloren. */
export async function verschluckeAntwort(request: APIRequestContext, email: string, liste: Liste = "warteliste"): Promise<void> {
  await request.delete(adresse(liste), { params: { email } });
}
