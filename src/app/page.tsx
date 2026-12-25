import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hinweis } from "@/shared/gestaltung";
import { einstiege } from "@/shared/gruppen";
import { marke } from "@/shared/marke";

export const metadata: Metadata = {
  description: `${marke.name} belohnt grüne Einkäufe: im Café, im Laden um die Ecke und später mit einem Konto für alle Läden.`,
};

export default function Startseite() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <h1 className="text-5xl text-gruen sm:text-7xl">Grün einkaufen. Belohnt werden.</h1>
          <p className="mt-6 max-w-prose text-lg text-text-leise sm:text-xl">
            {marke.name} verbindet Läden, die grüne Produkte haben, mit Menschen, die danach suchen. Es beginnt mit einer
            digitalen Stempelkarte.
          </p>
          <ul className="mt-6 grid gap-3 text-lg">
            <Baustein hinweis="Bald verfügbar">Die App mit deiner Stempelkarte</Baustein>
            <Baustein hinweis="Geplant">Leaves sammeln, wenn du grün einkaufst</Baustein>
            <Baustein hinweis="Geplant">Ein Konto für alle Läden</Baustein>
          </ul>
        </div>
        <figure>
          <Image
            src="/fotos/markt.webp"
            width={1200}
            height={800}
            alt="Kisten mit Bohnen, Gurken, Tomaten und Zucchini an einem Marktstand"
            preload
            sizes="(min-width: 1024px) 32rem, 100vw"
            className="aspect-4/3 w-full rounded-2xl object-cover lg:aspect-square"
          />
          <figcaption className="mt-2 text-sm text-text-leise">Symbolfoto</figcaption>
        </figure>
      </section>

      <section aria-labelledby="einstiege" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
        <h2 id="einstiege" className="text-3xl sm:text-5xl">
          Wer bist du?
        </h2>
        <p className="mt-3 text-lg text-text-leise">Anmelden kann sich jeder, egal wo.</p>
        <ul className="mt-8 grid auto-rows-fr gap-3">
          {einstiege().map((gruppe) => (
            <li key={gruppe.adresse}>
              <Link
                href={gruppe.adresse}
                className="group grid h-full min-h-36 grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 rounded-2xl bg-gruen px-6 py-6 text-white transition-colors hover:bg-text focus-visible:outline-gruen sm:px-9 md:grid-cols-[1fr_1.2fr_auto]"
              >
                <h3 className="text-2xl sm:text-4xl">{gruppe.titel}</h3>
                <p className="col-start-1 text-lg md:col-start-2">{gruppe.kurztext}</p>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="col-start-2 row-span-2 row-start-1 size-8 fill-none stroke-current stroke-2 transition-transform group-hover:translate-x-1.5 md:col-start-3 md:row-span-1"
                >
                  <path d="M4 12h16M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Baustein({ hinweis, children }: { hinweis: "Geplant" | "Bald verfügbar"; children: string }) {
  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {children} <Hinweis art={hinweis} />
    </li>
  );
}
