import type { APIRequestContext } from "@playwright/test";

/** Anfragen mit dieser E-Mail-Adresse, die der Test-Empfänger nach API-Vertrag angenommen hat. */
export async function imWiki(request: APIRequestContext, email: string): Promise<Record<string, string>[]> {
  return (await request.get(`${process.env.WIKI_URL}/empfangen`, { params: { email } })).json();
}
