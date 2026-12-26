import type { Metadata } from "next";
import { AnfrageAbschnitt } from "@/features/anfrage";
import { Auftakt, Hinweis, Titel } from "@/shared/gestaltung";
import { marke } from "@/shared/marke";

export const metadata: Metadata = {
  title: "Zusammenarbeit mit Ketten",
  description: "Grüne Einkäufe in allen Filialen belohnen: Wir planen die Zusammenarbeit gemeinsam mit Ketten. Frag ein Gespräch an.",
};

const themen = [
  { titel: "Sortiment", text: "Welche eurer Produkte zählen als grün, und wer pflegt die Auswahl?" },
  { titel: "Kasse", text: "Wie wird ein grüner Einkauf erkannt, ohne dass es an der Kasse länger dauert?" },
  { titel: "Kundenprogramm", text: "Ihr habt schon eine Karte oder App? Dann klären wir, wie beides zusammenpasst." },
  { titel: "Filialen", text: "Wo wäre ein sinnvoller Anfang, und woran erkennt ihr, dass es sich lohnt?" },
];

export default function Ketten() {
  return (
    <>
      <Auftakt
        titel="Grüne Einkäufe belohnen."
        betont="Gemeinsam planen."
        text="Ein fertiges Produkt für Ketten haben wir noch nicht. Wir möchten es mit euch entwickeln und beginnen mit einem Gespräch."
        knopf="Gespräch anfragen"
      >
        <div className="tinte bogen px-8 py-10 sm:px-10 sm:py-12 lg:rotate-1">
          <h2 className="text-xl sm:text-2xl">In Kürze zum Weitergeben</h2>
          <ul className="mt-5 grid gap-4 text-lg">
            <li className="border-t border-rand pt-4">{marke.name} will Menschen belohnen, die grüne Produkte kaufen.</li>
            <li className="border-t border-rand pt-4">Wir beginnen mit Cafés und kleinen Läden.</li>
            <li className="border-t border-rand pt-4">Eine Zusammenarbeit mit Ketten ist geplant. Den Weg dahin legen wir gemeinsam fest.</li>
          </ul>
        </div>
      </Auftakt>

      <section aria-labelledby="idee" className="tinte riss-oben riss-unten">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-[calc(var(--riss)+3.5rem)] sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="idee" className="titel-2">
              <Titel text="Die" betont="Idee" />
            </h2>
            <p className="mt-4">
              <Hinweis art="Geplant" />
            </p>
          </div>
          <div className="grid max-w-prose gap-4 text-lg">
            <p>
              Eure Kunden kaufen in einer Filiale ein grünes Produkt und sammeln dafür Leaves. Sie nutzen dasselbe Konto wie im
              Café oder im Laden nebenan.
            </p>
            <p>So wird die grüne Wahl im Regal sichtbar, und eure Kunden haben einen Grund, sie wieder zu treffen.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="themen" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="themen" className="titel-2">
          Worüber wir sprechen möchten
        </h2>
        <dl className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">
          {themen.map(({ titel, text }) => (
            <div key={titel}>
              <dt className="font-display text-xl font-extrabold [font-stretch:114%] sm:text-2xl">{titel}</dt>
              <dd className="mt-1.5 max-w-prose text-lg text-text-leise">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <AnfrageAbschnitt
        gruppe="ketten"
        art="gespraech"
        titel="Lass uns sprechen"
        text="Schreib uns, für welche Kette du arbeitest und was dich interessiert. Wir melden uns persönlich."
      />
    </>
  );
}
