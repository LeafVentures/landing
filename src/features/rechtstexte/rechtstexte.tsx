import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import stil from "./rechtstexte.module.css";

type Rechtstext = {
  /** Datei unter `texte/`, ohne Endung. */
  datei: string;
  titel: Metadata["title"];
  ueberschrift: string;
  sprache?: "en";
  nichtInSuchmaschinen?: true;
};

const rechtstexte = {
  impressum: { datei: "impressum", titel: "Impressum", ueberschrift: "Impressum", nichtInSuchmaschinen: true },
  datenschutzApp: {
    datei: "datenschutz-app",
    titel: "Datenschutzerklärung für die App",
    ueberschrift: "Datenschutzerklärung für die App „KlimaKarma“",
  },
  datenschutzWebsite: {
    datei: "datenschutz-website",
    titel: "Datenschutzerklärung für die Website",
    ueberschrift: "Datenschutzerklärung für klimakarma.app",
  },
  nutzungsbedingungen: {
    datei: "nutzungsbedingungen",
    titel: "Nutzungsbedingungen",
    ueberschrift: "Nutzungsbedingungen für die App „KlimaKarma“",
  },
  kontoLoeschen: { datei: "konto-loeschen", titel: "Konto löschen", ueberschrift: "KlimaKarma-Konto löschen" },
  support: { datei: "support", titel: "Support", ueberschrift: "Support" },
  privacyEn: {
    datei: "en-privacy",
    titel: { absolute: "Privacy Policy for the KlimaKarma App" },
    ueberschrift: "Privacy Policy for the “KlimaKarma” App",
    sprache: "en",
  },
  termsEn: { datei: "en-terms", titel: "Terms of Use", ueberschrift: "Terms of Use for the “KlimaKarma” App", sprache: "en" },
} satisfies Record<string, Rechtstext>;

export type RechtstextName = keyof typeof rechtstexte;

export function rechtstextMetadata(name: RechtstextName): Metadata {
  const { titel, nichtInSuchmaschinen }: Rechtstext = rechtstexte[name];
  return { title: titel, robots: nichtInSuchmaschinen && { index: false } };
}

/** Liest den Text beim Build; die HTML-Dateien stammen nur aus diesem Repo. */
export async function RechtstextSeite({ name }: { name: RechtstextName }) {
  const { datei, ueberschrift, sprache }: Rechtstext = rechtstexte[name];
  const html = await readFile(path.join(process.cwd(), "src/features/rechtstexte/texte", `${datei}.html`), "utf8");
  return (
    <article lang={sprache} className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="text-3xl font-bold tracking-tight wrap-break-word hyphens-auto text-gruen sm:text-4xl">{ueberschrift}</h1>
      <div className={stil.text} dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
