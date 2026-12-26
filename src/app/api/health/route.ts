export const dynamic = "force-dynamic";

/** Für Tests und Deploy: Läuft die Seite? Das Wiki zählt nicht dazu, ohne es bleibt die Seite benutzbar. */
export function GET() {
  return Response.json({ seite: "ok" });
}
