import type { Metadata } from "next";
import { AnfrageAbschnitt } from "@/features/anfrage";
import { Auftakt, Hinweis, Schritte, Titel } from "@/shared/gestaltung";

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
        titel="Sichtbar, wo"
        betont="gekauft wird."
        text="Dein grünes Produkt soll auffallen, wenn jemand vor dem Regal steht. Dafür planen wir Marken-Aktionen in Läden."
        knopf="Gespräch anfragen"
      >
        <Regal />
      </Auftakt>

      <section aria-labelledby="ablauf" className="wiese riss-oben riss-unten">
        <div className="mx-auto grid max-w-6xl gap-x-16 px-5 py-[calc(var(--riss)+3.5rem)] sm:px-8 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="ablauf" className="titel-2">
              <Titel text="So ist die Marken-Aktion" betont="gedacht" />
            </h2>
            <p className="mt-4">
              <Hinweis art="Geplant" />
            </p>
          </div>
          <Schritte schritte={ablauf} />
        </div>
      </section>

      <section aria-labelledby="nutzen" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="nutzen" className="titel-2">
          Was eine Aktion dir bringen soll
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="text-xl sm:text-2xl">Nah an der Entscheidung</h3>
            <p className="mt-3 max-w-prose text-lg text-text-leise">
              Du erreichst Menschen im Laden, nicht irgendwo davor. Belohnt wird der Kauf, nicht der Klick.
            </p>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl">Nur grüne Produkte</h3>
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

/** Schaubild: ein Regal, von Hand gezeichnet, in dem ein Produkt hervorsticht. */
function Regal() {
  return (
    <figure className="lg:rotate-1">
      <div className="tinte bogen px-6 py-8">
        <svg
          viewBox="0 0 400 320"
          role="img"
          aria-label="Schaubild: Ein Regal mit vielen Produkten, eines davon ist hervorgehoben."
          className="w-full fill-none stroke-current stroke-3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <filter id="hand-regal" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <g filter="url(#hand-regal)">
            {[135, 290].map((boden, reihe) => (
              <g key={boden}>
                {[0, 1, 2, 3, 4].map((platz) =>
                  reihe === 1 && platz === 2 ? (
                    <g key={platz}>
                      <path d={`M168 ${boden - 3}v-78l12-14v-14h40v14l12 14v78z`} className="fill-gruen-hell stroke-gruen-hell" />
                      <path d={`M182 ${boden - 42}l13 14 25-30`} className="stroke-grund stroke-9" />
                    </g>
                  ) : (platz + reihe) % 2 ? (
                    <path key={platz} d={`M${37 + platz * 70} ${boden - 3}v-68h46v68zM${37 + platz * 70} ${boden - 50}h46`} opacity="0.75" />
                  ) : (
                    <path
                      key={platz}
                      d={`M${40 + platz * 70} ${boden - 3}v-42l9-12v-18h22v18l9 12v42z`}
                      opacity="0.75"
                    />
                  ),
                )}
                <path d={`M14 ${boden}h372M16 ${boden + 5}h368`} />
              </g>
            ))}
          </g>
        </svg>
      </div>
      <figcaption className="mt-2 px-4 font-hand text-xl text-text-leise">Schaubild. So ist die Aktion gedacht.</figcaption>
    </figure>
  );
}
