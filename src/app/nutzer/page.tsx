import type { Metadata } from "next";
import { WartelisteFormular } from "@/features/warteliste";
import { einkaeufe } from "@/shared/einkaeufe";
import { Auftakt, Foto, Hinweis, Titel, Zeichnung } from "@/shared/gestaltung";
import { marke } from "@/shared/marke";

export const metadata: Metadata = {
  title: "Grün einkaufen und dafür belohnt werden",
  description: `${marke.name} belohnt grüne Einkäufe im Café und im Laden um die Ecke. Trag dich auf die Warteliste ein und erfahre vom Start.`,
};

export default function Nutzer() {
  return (
    <>
      <Auftakt
        titel="Dein grüner Einkauf"
        betont="zahlt sich aus."
        text="Kauf dort ein, wo es grüne Produkte gibt, und werde dafür belohnt. Trag dich ein, dann erfährst du als Erstes vom Start."
        knopf="Zur Warteliste"
        ziel="#warteliste"
      >
        <Foto
          src="/fotos/vorrat.webp"
          breite={1920}
          hoehe={1440}
          alt="Vorratsgläser mit Hafer, Bohnen und Getreide auf einem Regal"
          preload
          ausschnitt="aspect-4/3 object-right lg:aspect-square"
          neigung="lg:rotate-2"
        />
      </Auftakt>

      <section aria-labelledby="einkaeufe" className="wiese riss-oben riss-unten">
        <div className="mx-auto max-w-6xl px-5 py-[calc(var(--riss)+3.5rem)] sm:px-8">
          <h2 id="einkaeufe" className="titel-2">
            <Titel text="Welche Einkäufe" betont="belohnt werden" />
          </h2>
          <p className="mt-4 max-w-prose text-lg text-text-leise">
            Zum Beispiel diese. Welche Produkte zählen, siehst du später in jedem Laden, der mitmacht.
          </p>
          <ul className="mt-8 grid gap-8 md:grid-cols-3 md:gap-12">
            {einkaeufe.map(({ titel, text, motiv }) => (
              <li key={titel}>
                <Zeichnung motiv={motiv} className="w-24" />
                <h3 className="mt-5 text-xl sm:text-2xl">{titel}</h3>
                <p className="mt-2 text-lg text-text-leise">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ausblick" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="ausblick" className="titel-2">
          So wirst du belohnt
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-12">
          <Baustein titel="Die App mit deiner Stempelkarte" hinweis="Bald verfügbar">
            Du sammelst Stempel auf dem Handy. Ist die Karte voll, bekommst du die Belohnung, die der Laden festgelegt hat.
          </Baustein>
          <Baustein titel="Leaves" hinweis="Geplant">
            Für grüne Einkäufe sammelst du Leaves, zusätzlich zu den Stempeln.
          </Baustein>
          <Baustein titel="Ein Konto für alle Läden" hinweis="Geplant">
            Du brauchst nur ein Konto, egal in welchem teilnehmenden Laden du einkaufst.
          </Baustein>
        </div>
      </section>

      <section id="warteliste" aria-labelledby="warteliste-titel" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="grid gap-8 border-t-2 border-text pt-12 sm:pt-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="warteliste-titel" className="titel-2">
              Sei beim Start dabei
            </h2>
            <p className="mt-4 max-w-prose text-lg text-text-leise">
              Anmelden kann sich jeder, egal wo. Deine Postleitzahl zeigt uns, wo sich viele {marke.name} wünschen.
            </p>
          </div>
          <WartelisteFormular />
        </div>
      </section>
    </>
  );
}

function Baustein({ titel, hinweis, children }: { titel: string; hinweis: "Geplant" | "Bald verfügbar"; children: string }) {
  return (
    <div>
      <h3 className="text-xl sm:text-2xl">{titel}</h3>
      <p className="mt-2">
        <Hinweis art={hinweis} />
      </p>
      <p className="mt-3 max-w-prose text-lg text-text-leise">{children}</p>
    </div>
  );
}
