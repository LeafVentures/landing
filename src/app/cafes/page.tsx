import type { Metadata } from "next";
import Image from "next/image";
import { AnfrageFormular } from "@/features/anfrage";
import { Stempelkarte } from "@/features/stempelkarte";
import { Hinweis } from "@/shared/gestaltung";

export const metadata: Metadata = {
  title: "Digitale Stempelkarte für Cafés und Gastro",
  description: "Gewinne Stammgäste mit einer digitalen Stempelkarte. Die Belohnung bestimmst du. Zum Start kostenlos.",
};

const ablauf = [
  { titel: "Du legst die Belohnung fest", text: "Zum Beispiel ein Getränk oder ein Stück Kuchen. Du entscheidest, was dir ein Stammgast wert ist." },
  { titel: "Dein Gast sammelt Stempel", text: "Die Karte ist auf dem Handy. Sie geht nicht verloren und liegt nicht zu Hause." },
  { titel: "Die Karte ist voll", text: "Dein Gast löst die Belohnung bei dir ein. Danach beginnt die nächste Karte." },
];

export default function Cafes() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <h1 className="text-5xl text-gruen sm:text-7xl">Aus Gästen werden Stammgäste.</h1>
          <p className="mt-6 max-w-prose text-lg text-text-leise sm:text-xl">
            Mit einer digitalen Stempelkarte für dein Café, deine Bar oder dein Restaurant. Die Belohnung bestimmst du. Zum
            Start kostenlos.
          </p>
          <a
            href="#anfrage"
            className="mt-8 inline-flex h-13 items-center rounded-md bg-gruen px-7 text-lg font-bold text-white transition-colors hover:bg-text focus-visible:outline-gruen"
          >
            Anfrage schreiben
          </a>
        </div>
        <Stempelkarte />
      </section>

      <section aria-labelledby="ablauf" className="border-y border-linie bg-flaeche">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <figure>
            <Image
              src="/fotos/cafe.webp"
              width={1200}
              height={800}
              alt="Eine Tasse Cappuccino auf einem roten Holztisch vor einem Café"
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="aspect-3/2 w-full rounded-2xl object-cover object-right lg:aspect-4/5"
            />
            <figcaption className="mt-2 text-sm text-text-leise">Symbolfoto</figcaption>
          </figure>
          <div className="self-center">
            <h2 id="ablauf" className="text-3xl sm:text-5xl">
              So läuft die Stempelkarte
            </h2>
            <p className="mt-4">
              <Hinweis art="Bald verfügbar" />
            </p>
            <ol className="mt-8 grid gap-7">
              {ablauf.map((schritt, index) => (
                <li key={schritt.titel} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
                  <span aria-hidden="true" className="font-display text-4xl leading-none font-bold text-gruen">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl">{schritt.titel}</h3>
                    <p className="mt-1.5 max-w-prose text-lg text-text-leise">{schritt.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="ausblick" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="ausblick" className="text-3xl sm:text-5xl">
          Was danach kommt
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="text-2xl">Leaves</h3>
            <p className="mt-2">
              <Hinweis art="Geplant" />
            </p>
            <p className="mt-3 max-w-prose text-lg text-text-leise">
              Gäste sammeln Leaves, wenn sie grüne Produkte wählen. So lohnt sich der Haferdrink oder der Mehrwegbecher auch
              für sie.
            </p>
          </div>
          <div>
            <h3 className="text-2xl">Ein Konto für alle Läden</h3>
            <p className="mt-2">
              <Hinweis art="Geplant" />
            </p>
            <p className="mt-3 max-w-prose text-lg text-text-leise">
              Wer im Laden nebenan sammelt, findet auch zu dir. Deine Stempelkarte und deine Belohnung bleiben deine eigenen.
            </p>
          </div>
        </div>
      </section>

      <section id="anfrage" aria-labelledby="anfrage-titel" className="border-t border-linie bg-flaeche">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="anfrage-titel" className="text-3xl sm:text-5xl">
              Mach mit
            </h2>
            <p className="mt-4 max-w-prose text-lg text-text-leise">
              Schreib uns kurz, wer du bist. Wir melden uns persönlich. Anmelden kann sich jeder, egal wo.
            </p>
          </div>
          <AnfrageFormular gruppe="cafes" />
        </div>
      </section>
    </>
  );
}
