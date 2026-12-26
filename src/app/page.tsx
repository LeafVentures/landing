import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { einkaeufe } from "@/shared/einkaeufe";
import { Einstieg, Foto, knopf, knopfZwei, Titel, Zeichnung } from "@/shared/gestaltung";
import { einstiege } from "@/shared/gruppen";
import { marke } from "@/shared/marke";

export const metadata: Metadata = {
  description: `${marke.name} belohnt grüne Einkäufe: im Café, im Laden um die Ecke und später mit einem Konto für alle Läden.`,
};

export default function Startseite() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-8 pb-16 sm:px-8 sm:pt-12 sm:pb-24 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <div>
          <h1 className="titel-1">
            <Titel text="Grün einkaufen." betont="Belohnt werden." zieht />
          </h1>
          <p className="mt-7 max-w-lg text-lg text-text-leise sm:text-xl">
            {marke.name} verbindet Läden, die grüne Produkte haben, mit Menschen, die danach suchen.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/cafes" className={knopf}>
              Ich habe ein Café
            </Link>
            <Link href="/nutzer" className={knopfZwei}>
              Ich kaufe ein
            </Link>
          </div>
        </div>
        <Foto
          src="/fotos/tomaten.webp"
          breite={1920}
          hoehe={1280}
          alt="Eine Schale Tomaten wird von Hand zu Hand gereicht"
          preload
          ausschnitt="aspect-4/3 lg:aspect-4/5"
          neigung="lg:rotate-2"
        />
      </section>

      <section aria-labelledby="einkaeufe" className="wiese riss-oben riss-unten">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-[calc(var(--riss)+3.5rem)] sm:px-8 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <div>
            <h2 id="einkaeufe" className="titel-2">
              <Titel text="Welche Einkäufe" betont="belohnt werden" />
            </h2>
            <ul className="mt-10 grid gap-9">
              {einkaeufe.map(({ titel, text, motiv }) => (
                <li key={titel} className="grid grid-cols-[4.5rem_1fr] items-center gap-x-5 sm:grid-cols-[6rem_1fr] sm:gap-x-8">
                  <Zeichnung motiv={motiv} />
                  <div>
                    <h3 className="text-xl sm:text-2xl">{titel}</h3>
                    <p className="mt-1.5 max-w-prose text-lg text-text-leise">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <Foto
            src="/fotos/korb.webp"
            breite={1920}
            hoehe={1280}
            alt="Ein geflochtener Korb mit Spargel, Tomaten, Avocados und Paprika"
            ausschnitt="aspect-4/3 lg:aspect-3/4"
            neigung="self-center lg:-rotate-2"
          />
        </div>
      </section>

      <section aria-labelledby="einstiege" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 id="einstiege" className="titel-2">
          Wer bist du?
        </h2>
        <p className="mt-3 text-lg text-text-leise">Anmelden kann sich jeder, egal wo.</p>
        <ul className="mt-8 grid auto-rows-fr border-b-2 border-text">
          {einstiege().map(({ adresse, titel, kurztext }) => (
            <li key={adresse}>
              <Einstieg adresse={adresse} titel={titel} text={kurztext} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cafe" className="mx-auto max-w-7xl px-3 pb-16 sm:px-8 sm:pb-24">
        <div className="tinte bogen grid lg:grid-cols-[1fr_1.15fr]">
          <figure className="relative min-h-80 lg:min-h-[34rem]">
            <Image
              src="/fotos/runde.webp"
              fill
              alt="Drei Gäste stoßen im Café mit ihren Getränken an"
              sizes="(min-width: 1024px) 52rem, 125vw"
              className="object-cover object-[25%_50%] lg:object-center"
            />
            <figcaption className="absolute top-7 left-8 font-hand text-xl text-text">Symbolfoto</figcaption>
          </figure>
          <div className="self-center px-7 pt-10 pb-14 sm:px-12 lg:px-14">
            <h2 id="cafe" className="titel-2">
              <Titel text="Aus Gästen werden" betont="Stammgäste." />
            </h2>
            <p className="mt-6 max-w-prose text-lg text-text-leise sm:text-xl">
              Belohne deine Gäste, wenn sie wiederkommen. Die Belohnung bestimmst du. Zum Start kostenlos.
            </p>
            <Link href="/cafes#anfrage" className={`${knopf} mt-8`}>
              Anfrage schreiben
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
