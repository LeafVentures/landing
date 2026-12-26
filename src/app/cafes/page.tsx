import type { Metadata } from "next";
import { AnfrageAbschnitt } from "@/features/anfrage";
import { Stempelkarte } from "@/features/stempelkarte";
import { Auftakt, Foto, Hinweis, Schritte, Titel } from "@/shared/gestaltung";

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
      <Auftakt
        titel="Aus Gästen werden"
        betont="Stammgäste."
        text="Mit einer digitalen Stempelkarte für dein Café, deine Bar oder dein Restaurant. Die Belohnung bestimmst du. Zum Start kostenlos."
        knopf="Anfrage schreiben"
      >
        <Stempelkarte />
      </Auftakt>

      <section aria-labelledby="ablauf" className="tinte riss-oben riss-unten">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-[calc(var(--riss)+3.5rem)] sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <Foto
              src="/fotos/cafe.webp"
              breite={1200}
              hoehe={800}
              alt="Eine Tasse Cappuccino auf einem roten Holztisch vor einem Café"
              ausschnitt="aspect-3/2 object-right lg:aspect-4/5"
              neigung="self-center lg:-rotate-2"
            />
          <div className="self-center">
            <h2 id="ablauf" className="titel-2">
              <Titel text="So läuft die" betont="Stempelkarte" />
            </h2>
            <p className="mt-4">
              <Hinweis art="Bald verfügbar" />
            </p>
            <Schritte schritte={ablauf} />
          </div>
        </div>
      </section>

      <section aria-labelledby="ausblick" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="ausblick" className="titel-2">
          Was danach kommt
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="text-xl sm:text-2xl">Leaves</h3>
            <p className="mt-2">
              <Hinweis art="Geplant" />
            </p>
            <p className="mt-3 max-w-prose text-lg text-text-leise">
              Gäste sammeln Leaves, wenn sie grüne Produkte wählen. So lohnt sich der Haferdrink oder der Mehrwegbecher auch
              für sie.
            </p>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl">Ein Konto für alle Läden</h3>
            <p className="mt-2">
              <Hinweis art="Geplant" />
            </p>
            <p className="mt-3 max-w-prose text-lg text-text-leise">
              Wer im Laden nebenan sammelt, findet auch zu dir. Deine Stempelkarte und deine Belohnung bleiben deine eigenen.
            </p>
          </div>
        </div>
      </section>

      <AnfrageAbschnitt
        gruppe="cafes"
        art="laden"
        titel="Mach mit"
        text="Schreib uns kurz, wer du bist. Wir melden uns persönlich. Anmelden kann sich jeder, egal wo."
      />
    </>
  );
}
