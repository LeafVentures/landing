/** Das Wiki hat geantwortet, den Aufruf aber abgelehnt oder nicht geschafft. */
export class WikiFehler extends Error {
  constructor(readonly status: number) {
    super(`Wiki antwortet mit ${status}`);
  }
}

/**
 * Schickt Daten an die API des internen Wikis (`WIKI_URL`, Vertrag: KLI-19); nur auf dem Server aufrufen.
 * Wirft, wenn das Wiki sie nicht annimmt. `pfad` ist der Teil nach `/api/webseite/`.
 */
export async function sendeAnWiki(pfad: string, daten: Record<string, unknown>): Promise<void> {
  await rufeWiki(pfad, daten);
}

/**
 * Wie `sendeAnWiki`, liefert aber die Antwort und versucht es ohne brauchbare Antwort ein zweites Mal.
 * Nur für Aufrufe, die das Wiki doppelt verträgt (Vertrag Warteliste und Newsletter: KLI-22).
 */
export async function frageWiki<Antwort>(pfad: string, daten: Record<string, unknown>): Promise<Antwort> {
  const versuch = async () => (await (await rufeWiki(pfad, daten)).json()) as Antwort;
  try {
    return await versuch();
  } catch (fehler) {
    if (fehler instanceof WikiFehler && fehler.status < 500) throw fehler;
    return versuch();
  }
}

async function rufeWiki(pfad: string, daten: Record<string, unknown>): Promise<Response> {
  const { WIKI_URL, WIKI_API_TOKEN } = process.env;
  if (!WIKI_URL || !WIKI_API_TOKEN) throw new Error("WIKI_URL oder WIKI_API_TOKEN fehlt (siehe .env.example)");
  const antwort = await fetch(new URL(`/api/webseite/${pfad}`, WIKI_URL), {
    method: "POST",
    headers: { authorization: `Bearer ${WIKI_API_TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify(daten),
    // Eine Weiterleitung führt zur Anmeldeseite; deren 200 hieße fälschlich „gespeichert“.
    redirect: "error",
    // Besucher warten auf die Antwort.
    signal: AbortSignal.timeout(5_000),
  });
  // 201: gespeichert, 200: diese `id` gab es schon oder der Aufruf legt nichts an.
  if (antwort.status !== 201 && antwort.status !== 200) throw new WikiFehler(antwort.status);
  return antwort;
}
