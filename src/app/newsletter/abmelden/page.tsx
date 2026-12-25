import type { Metadata } from "next";
import { Abmeldung } from "@/features/newsletter";

export const metadata: Metadata = {
  title: "Newsletter abmelden",
  robots: { index: false },
  // Die Adresse enthält das Token, andere Seiten bekommen sie nicht. `no-referrer` ließe das Formular ohne JavaScript scheitern.
  referrer: "same-origin",
};

export default async function NewsletterAbmelden({ searchParams }: { searchParams: Promise<{ t?: string | string[] }> }) {
  const { t } = await searchParams;
  return <Abmeldung token={typeof t === "string" ? t : ""} />;
}
