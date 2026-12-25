import type { APIRequestContext } from "@playwright/test";

/** Anfragen mit dieser E-Mail-Adresse, die der Test-Empfänger nach API-Vertrag angenommen hat. */
export async function imWiki(request: APIRequestContext, email: string): Promise<Record<string, string>[]> {
  return (await request.get(`${process.env.WIKI_URL}/empfangen`, { params: { email } })).json();
}

export type Eintrag = {
  email: string;
  status: "offen" | "bestaetigt" | "ohne_double_opt_in";
  plz?: string;
  einwilligung?: { version: string; text: string };
  linkHash?: string;
  linkLaeuftAb?: string;
  letzteMailAm: number;
  /** Nur im Test: Das Bestätigen scheitert mit 500. */
  gestoert?: boolean;
};

const warteliste = () => `${process.env.WIKI_URL}/empfangen/warteliste`;

/** Einträge der Warteliste mit dieser E-Mail-Adresse, wie der Test-Empfänger sie nach API-Vertrag führt. */
export async function aufDerWarteliste(request: APIRequestContext, email: string): Promise<Eintrag[]> {
  return (await request.get(warteliste(), { params: { email } })).json();
}

/** Ändert einen Eintrag im Test-Empfänger oder legt ihn an, zum Beispiel mit abgelaufenem Link. */
export async function stelleEintrag(request: APIRequestContext, email: string, data: Partial<Eintrag>): Promise<void> {
  await request.patch(warteliste(), { params: { email }, data });
}

/** Die nächste Anmeldung dieser Adresse kommt im Test-Empfänger an, aber seine Antwort geht verloren. */
export async function verschluckeAntwort(request: APIRequestContext, email: string): Promise<void> {
  await request.delete(warteliste(), { params: { email } });
}
