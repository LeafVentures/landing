import type { Metadata } from "next";
import { AnfrageAbschnitt } from "@/features/anfrage";
import { Auftakt, Hinweis, Schritte } from "@/shared/gestaltung";

export const metadata: Metadata = {
  title: "Marken-Aktionen für grüne Produkte",
  description: "Mach dein grünes Produkt dort sichtbar, wo es gekauft wird. So ist die Marken-Aktion gedacht. Frag ein Gespräch an.",
};

const ablauf = [
  { titel: "Du wählst ein grünes Produkt", text: "Es steht im Mittelpunkt der Aktion und muss unsere Regeln für grüne Produkte erfüllen." },
  { titel: "Läden zeigen die Aktion", text: "Mitmachen können Läden, die dein Produkt schon führen oder neu aufnehmen möchten." },
  { titel: "Der Kauf wird belohnt", text: "Wer dein Produkt in einem dieser Läden kauft, sammelt dafür Leaves." },
];

export default function Marken() {
  return (
    <>
      <Auftakt
        titel="Sichtbar, wo gekauft wird."
        text="Dein grünes Produkt soll auffallen, wenn jemand vor dem Regal steht. Dafür planen wir Marken-Aktionen in Läden."
        knopf="Gespräch anfragen"
      >
        <Regal />
      </Auftakt>

      <section aria-labelledby="ablauf" className="border-y border-linie bg-flaeche">
        <div className="mx-auto grid max-w-6xl gap-x-16 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="ablauf" className="text-3xl sm:text-5xl">
              So ist die Marken-Aktion gedacht
            </h2>
            <p className="mt-4">
              <Hinweis art="Geplant" />
            </p>
          </div>
          <Schritte schritte={ablauf} />
        </div>
      </section>

      <section aria-labelledby="nutzen" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="nutzen" className="text-3xl sm:text-5xl">
          Was eine Aktion dir bringen soll
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="text-2xl">Nah an der Entscheidung</h3>
            <p className="mt-3 max-w-prose text-lg text-text-leise">
              Du erreichst Menschen im Laden, nicht irgendwo davor. Belohnt wird der Kauf, nicht der Klick.
            </p>
          </div>
          <div>
            <h3 className="text-2xl">Nur grüne Produkte</h3>
            <p className="mt-3 max-w-prose text-lg text-text-leise">
              Dein Produkt steht neben anderen, die dieselben Regeln erfüllen. Das macht die Auswahl glaubwürdig.
            </p>
          </div>
        </div>
      </section>

      <AnfrageAbschnitt
        gruppe="marken"
        art="gespraech"
        titel="Lass uns sprechen"
        text="Schreib uns, um welches Produkt es geht und was du dir vorstellst. Wir melden uns persönlich."
      />
    </>
  );
}

/** Schaubild: ein Regal, in dem ein Produkt hervorsticht. */
function Regal() {
  return (
    <figure>
      <svg
        viewBox="0 0 400 320"
        role="img"
        aria-label="Schaubild: Ein Regal mit vielen Produkten, eines davon ist hervorgehoben."
        className="w-full rounded-2xl bg-gruen"
      >
        {[130, 270].map((boden, reihe) => (
          <g key={boden}>
            {[0, 1, 2, 3, 4].map((platz) =>
              reihe === 1 && platz === 2 ? (
                <g key={platz}>
                  <rect x="165" y={boden - 100} width="70" height="100" rx="8" className="fill-white" />
                  <path
                    d={`M182 ${boden - 48}l12 13 25-28`}
                    className="fill-none stroke-gruen stroke-8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ) : (
                <rect
                  key={platz}
                  x={35 + platz * 70}
                  y={boden - 62 - ((platz + reihe) % 2) * 14}
                  width="50"
                  height={62 + ((platz + reihe) % 2) * 14}
                  rx="6"
                  className="fill-white/25"
                />
              ),
            )}
            <rect x="20" y={boden} width="360" height="6" rx="3" className="fill-white" />
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 text-sm text-text-leise">Schaubild. So ist die Aktion gedacht.</figcaption>
    </figure>
  );
}
