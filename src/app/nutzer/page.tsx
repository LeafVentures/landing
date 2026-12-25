import type { Metadata } from "next";
import Image from "next/image";
import { WartelisteFormular } from "@/features/warteliste";
import { Hinweis } from "@/shared/gestaltung";
import { marke } from "@/shared/marke";

export const metadata: Metadata = {
  title: "Grün einkaufen und dafür belohnt werden",
  description: `${marke.name} belohnt grüne Einkäufe im Café und im Laden um die Ecke. Trag dich auf die Warteliste ein und erfahre vom Start.`,
};

const einkaeufe = [
  { titel: "Im Café", text: "Der Haferdrink im Kaffee, das pflanzliche Gericht oder der Becher, den du zurückbringst." },
  { titel: "Beim Lebensmittelkauf", text: "Bio, aus der Region oder ohne Verpackung." },
  { titel: "Im Laden um die Ecke", text: "Gebraucht statt neu, repariert statt weggeworfen oder zum Nachfüllen." },
];

export default function Nutzer() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <h1 className="text-5xl text-gruen sm:text-7xl">Dein grüner Einkauf zahlt sich aus.</h1>
          <p className="mt-6 max-w-prose text-lg text-text-leise sm:text-xl">
            Kauf dort ein, wo es grüne Produkte gibt, und werde dafür belohnt. Trag dich ein, dann erfährst du als Erstes vom
            Start.
          </p>
          <a
            href="#warteliste"
            className="mt-8 inline-flex h-13 items-center rounded-md bg-gruen px-7 text-lg font-bold text-white transition-colors hover:bg-text focus-visible:outline-gruen"
          >
            Zur Warteliste
          </a>
        </div>
        <figure>
          <Image
            src="/fotos/markt.webp"
            width={1200}
            height={800}
            alt="Kisten mit Bohnen, Gurken, Tomaten und Zucchini an einem Marktstand"
            preload
            sizes="(min-width: 1024px) 28rem, 100vw"
            className="aspect-4/3 w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-sm text-text-leise">Symbolfoto</figcaption>
        </figure>
      </section>

      <section aria-labelledby="einkaeufe" className="border-y border-linie bg-flaeche">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 id="einkaeufe" className="text-3xl sm:text-5xl">
            Welche Einkäufe belohnt werden
          </h2>
          <p className="mt-4 max-w-prose text-lg text-text-leise">
            Zum Beispiel diese. Welche Produkte zählen, siehst du später in jedem Laden, der mitmacht.
          </p>
          <ul className="mt-8 grid gap-8 md:grid-cols-3 md:gap-12">
            {einkaeufe.map(({ titel, text }) => (
              <li key={titel}>
                <h3 className="text-2xl">{titel}</h3>
                <p className="mt-2 text-lg text-text-leise">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ausblick" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="ausblick" className="text-3xl sm:text-5xl">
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

      <section id="warteliste" aria-labelledby="warteliste-titel" className="border-t border-linie bg-flaeche">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="warteliste-titel" className="text-3xl sm:text-5xl">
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
      <h3 className="text-2xl">{titel}</h3>
      <p className="mt-2">
        <Hinweis art={hinweis} />
      </p>
      <p className="mt-3 max-w-prose text-lg text-text-leise">{children}</p>
    </div>
  );
}
