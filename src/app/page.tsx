import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { einkaeufe } from "@/shared/einkaeufe";
import { Hinweis, Ladenfront } from "@/shared/gestaltung";
import { einstiege } from "@/shared/gruppen";
import { marke } from "@/shared/marke";

export const metadata: Metadata = {
  description: `${marke.name} belohnt grüne Einkäufe: im Café, im Laden um die Ecke und später mit einem Konto für alle Läden.`,
};

const knopf = "inline-flex min-h-13 items-center rounded-md px-7 py-2 text-lg font-bold transition-colors";

export default function Startseite() {
  return (
    <>
      <section className="relative bg-gruen text-white">
        <div className="mx-auto max-w-6xl px-5 pt-12 pb-10 sm:px-8 sm:pt-16 lg:flex lg:min-h-[40rem] lg:items-center lg:py-16">
          <div className="lg:w-[46%]">
            <h1 className="text-5xl sm:text-7xl lg:text-[3.4rem] xl:text-[4.25rem]">
              Grün einkaufen. <span className="sm:block">Belohnt werden.</span>
            </h1>
            <p className="mt-6 max-w-prose text-lg sm:text-xl">
              {marke.name} verbindet Läden, die grüne Produkte haben, mit Menschen, die danach suchen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cafes" className={`${knopf} bg-aprikose text-text hover:bg-white`}>
                Ich habe ein Café
              </Link>
              <Link href="/nutzer" className={`${knopf} border-2 border-white hover:bg-white hover:text-gruen`}>
                Ich kaufe ein
              </Link>
            </div>
          </div>
        </div>
        <figure className="relative aspect-4/3 lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
          <Image
            src="/fotos/tasse.webp"
            fill
            alt="Zwei Hände halten eine Tasse Cappuccino"
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <figcaption className="absolute right-0 bottom-0 bg-gruen px-3 py-1 text-sm">Symbolfoto</figcaption>
        </figure>
      </section>

      <section aria-labelledby="einkaeufe" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="self-center">
            <h2 id="einkaeufe" className="text-3xl sm:text-5xl">
              Welche Einkäufe belohnt werden
            </h2>
            <ul className="mt-8 divide-y divide-linie">
              {einkaeufe.map(({ titel, text }) => (
                <li key={titel} className="py-5">
                  <h3 className="text-2xl">{titel}</h3>
                  <p className="mt-1.5 max-w-prose text-lg text-text-leise">{text}</p>
                </li>
              ))}
            </ul>
          </div>
          <figure>
            <Image
              src="/fotos/markt.webp"
              width={1024}
              height={683}
              alt="Knoblauch, Rote Bete, Möhren und Zwiebeln auf Holzkisten"
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="aspect-4/3 w-full rounded-2xl object-cover lg:aspect-4/5"
            />
            <figcaption className="mt-2 text-sm text-text-leise">Symbolfoto</figcaption>
          </figure>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-5 border-t border-linie pt-10 md:grid-cols-3">
          <h2 className="text-2xl sm:text-3xl">Woran wir bauen</h2>
          <ul className="grid gap-3 text-lg md:col-span-2">
            <Baustein hinweis="Bald verfügbar">Die App</Baustein>
            <Baustein hinweis="Geplant">Leaves sammeln, wenn du grün einkaufst</Baustein>
            <Baustein hinweis="Geplant">Ein Konto für alle Läden</Baustein>
          </ul>
        </div>
      </section>

      <section aria-labelledby="cafe" className="grid bg-aprikose lg:grid-cols-2">
        <figure className="relative min-h-72 sm:min-h-96 lg:min-h-[32rem]">
          <Image
            src="/fotos/filterkaffee.webp"
            fill
            alt="Eine Person gießt mit einer Kupferkanne Filterkaffee auf"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <figcaption className="absolute bottom-0 left-0 bg-aprikose px-3 py-1 text-sm">Symbolfoto</figcaption>
        </figure>
        <div className="self-center px-5 py-14 sm:px-8 lg:max-w-xl lg:px-16">
          <h2 id="cafe" className="text-4xl sm:text-6xl">
            Aus Gästen werden Stammgäste.
          </h2>
          <p className="mt-5 text-lg sm:text-xl">
            Belohne deine Gäste, wenn sie wiederkommen. Die Belohnung bestimmst du. Zum Start kostenlos.
          </p>
          <Link href="/cafes#anfrage" className={`${knopf} mt-8 bg-gruen text-white hover:bg-text focus-visible:outline-gruen`}>
            Anfrage schreiben
          </Link>
        </div>
      </section>

      <section aria-labelledby="einstiege" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 id="einstiege" className="text-3xl sm:text-5xl">
          Wer bist du?
        </h2>
        <p className="mt-3 text-lg text-text-leise">Anmelden kann sich jeder, egal wo.</p>
        <ul className="mt-10 grid auto-rows-fr gap-6 lg:grid-cols-5 lg:gap-3">
          {einstiege().map(({ adresse, titel, kurztext }, index) => (
            <li key={adresse}>
              <Ladenfront adresse={adresse} titel={titel} text={kurztext} markise={index % 2 ? "aprikose" : "gruen"} />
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
