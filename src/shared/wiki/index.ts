/**
 * Schickt Daten an die API des internen Wikis (`WIKI_URL`, Vertrag: KLI-19); nur auf dem Server aufrufen.
 * Wirft, wenn das Wiki sie nicht annimmt. `pfad` ist der Teil nach `/api/webseite/`.
 */
export async function sendeAnWiki(pfad: string, daten: Record<string, string | undefined>): Promise<void> {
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
  // 201: gespeichert, 200: diese `id` gab es schon.
  if (antwort.status !== 201 && antwort.status !== 200) throw new Error(`Wiki antwortet mit ${antwort.status}`);
}
