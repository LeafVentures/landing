import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Stempelkarte, Stempelreihe } from "@/features/stempelkarte";
import { Hinweis, Ladenfront } from "@/shared/gestaltung";
import { einstiege } from "@/shared/gruppen";
import { marke } from "@/shared/marke";

export const metadata: Metadata = {
  description: `${marke.name} belohnt grüne Einkäufe: im Café, im Laden um die Ecke und später mit einem Konto für alle Läden.`,
};

const ablauf = [
  { gestempelt: 1, titel: "Du kaufst ein", text: "In einem Café oder Laden, der mitmacht." },
  { gestempelt: 3, titel: "Du sammelst Stempel", text: "Die Karte ist auf dem Handy. Sie geht nicht verloren und liegt nicht zu Hause." },
  { gestempelt: 4, titel: "Du wirst belohnt", text: "Ist die Karte voll, bekommst du die Belohnung, die der Laden festgelegt hat." },
] as const;

const knopf = "inline-flex min-h-13 items-center rounded-md px-7 py-2 text-lg font-bold transition-colors";

export default function Startseite() {
  return (
    <>
      <section className="relative bg-gruen text-white">
        <div className="mx-auto max-w-6xl px-5 pt-12 pb-10 sm:px-8 sm:pt-16 lg:flex lg:min-h-[40rem] lg:items-center lg:py-16">
          <div className="lg:w-[46%]">
            <h1 className="text-5xl sm:text-7xl lg:text-[3.4rem] xl:text-[4rem]">
              Grün einkaufen. <span className="sm:block">Belohnt werden.</span>
            </h1>
            <p className="mt-6 max-w-prose text-lg sm:text-xl">
              {marke.name} verbindet Läden, die grüne Produkte haben, mit Menschen, die danach suchen. Es beginnt mit einer
              digitalen Stempelkarte.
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
        <div className="relative lg:static">
          <figure className="absolute inset-x-0 top-24 bottom-0 lg:top-0 lg:left-auto lg:w-[42%]">
            <Image
              src="/fotos/tasse.webp"
              fill
              alt="Zwei Hände halten eine Tasse Cappuccino"
              preload
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
            <figcaption className="absolute right-0 bottom-0 bg-gruen px-3 py-1 text-sm">Symbolfoto</figcaption>
          </figure>
          <div className="relative mx-auto w-64 pb-14 sm:w-72 lg:absolute lg:-bottom-14 lg:left-1/2 lg:pb-0">
            <Stempelkarte />
          </div>
        </div>
      </section>

      <section aria-labelledby="ablauf" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:pt-32">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <h2 id="ablauf" className="text-3xl sm:text-5xl">
            So läuft die Stempelkarte
          </h2>
          <Hinweis art="Bald verfügbar" />
        </div>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
          {ablauf.map(({ gestempelt, titel, text }) => (
            <li key={titel}>
              <Stempelreihe gestempelt={gestempelt} />
              <h3 className="mt-5 text-2xl">{titel}</h3>
              <p className="mt-2 max-w-prose text-lg text-text-leise">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid gap-x-8 gap-y-5 border-t border-linie pt-10 md:grid-cols-3 lg:gap-x-12">
          <h2 className="text-2xl sm:text-3xl">Was danach kommt</h2>
          <ul className="grid gap-3 text-lg md:col-span-2">
            <li className="flex flex-wrap items-center gap-x-3 gap-y-1">
              Leaves sammeln, wenn du grün einkaufst <Hinweis art="Geplant" />
            </li>
            <li className="flex flex-wrap items-center gap-x-3 gap-y-1">
              Ein Konto für alle Läden <Hinweis art="Geplant" />
            </li>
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
            Mit einer digitalen Stempelkarte für dein Café, deine Bar oder dein Restaurant. Die Belohnung bestimmst du. Zum
            Start kostenlos.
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
