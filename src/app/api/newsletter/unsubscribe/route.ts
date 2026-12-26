import type { NextRequest } from "next/server";
import { redirect } from "next/navigation";
import { loeseAbmeldelinkEin } from "@/features/newsletter";

// Die Adresse steht in der Kopfzeile `List-Unsubscribe` bisheriger Newsletter-E-Mails und muss darum so bleiben.

const tokenAus = (anfrage: NextRequest): string => anfrage.nextUrl.searchParams.get("t") ?? "";

/** Abmelde-Knopf des Mail-Programms (One-Click nach RFC 8058). */
export async function POST(anfrage: NextRequest): Promise<Response> {
  try {
    await loeseAbmeldelinkEin(tokenAus(anfrage));
  } catch (fehler) {
    console.error("Newsletter nicht per One-Click abgemeldet", fehler);
    return new Response(null, { status: 500 });
  }
  // Auch bei unbekanntem Link 200: Die Antwort verrät nicht, welche Links es gibt.
  return new Response(null, { status: 200 });
}

/** Meldet nicht ab: Mail-Programme rufen Links vorab auf. */
export function GET(anfrage: NextRequest): never {
  redirect(`/newsletter/abmelden?${new URLSearchParams({ t: tokenAus(anfrage) })}`);
}
