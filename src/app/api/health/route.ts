import { datenbank } from "@/shared/datenbank";

export const dynamic = "force-dynamic";

/** Für Tests und Deploy: Läuft die Seite, und erreicht sie ihre Datenbank? */
export async function GET() {
  try {
    await datenbank().$queryRaw`SELECT 1`;
    return Response.json({ datenbank: "ok" });
  } catch (fehler) {
    console.error("Datenbank nicht erreichbar", fehler);
    return Response.json({ datenbank: "fehler" }, { status: 503 });
  }
}
