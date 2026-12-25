import type { Metadata } from "next";
import Image from "next/image";
import { AnfrageAbschnitt } from "@/features/anfrage";
import { Auftakt, Hinweis } from "@/shared/gestaltung";

export const metadata: Metadata = {
  title: "Mehr Kunden für kleine Läden mit grünen Produkten",
  description: "Kunden finden deinen Laden, weil du grüne Produkte hast. Für Bioladen, Secondhand, Werkstatt und mehr. Zum Start kostenlos.",
};

const beispiele = [
  { laden: "Unverpacktladen", einkauf: "Nudeln und Linsen, abgefüllt ins eigene Glas" },
  { laden: "Bioladen oder Hofladen", einkauf: "Gemüse und Brot aus ökologischem Anbau" },
  { laden: "Secondhand-Laden", einkauf: "Eine Jacke, die schon jemand getragen hat" },
  { laden: "Fahrradwerkstatt", einkauf: "Eine Reparatur statt eines neuen Rads" },
  { laden: "Weltladen", einkauf: "Kaffee und Schokolade aus fairem Handel" },
];

const kriterien = [
  { titel: "Mit anerkanntem Siegel", text: "Zum Beispiel das Bio-Siegel, der Blaue Engel oder Fairtrade." },
  { titel: "Gebraucht oder repariert", text: "Secondhand, aufgearbeitete Geräte und jede Reparatur, die einen Neukauf ersetzt." },
  { titel: "Ohne Einwegverpackung", text: "Lose Ware, Nachfüllen und Mehrweg." },
  { titel: "Rein pflanzlich", text: "Lebensmittel ohne tierische Zutaten, zum Beispiel Haferdrink oder Aufstriche." },
];

export default function Laeden() {
  return (
    <>
      <Auftakt
        titel="Kunden finden dich, weil du grüne Produkte hast."
        text="Du führst schon, was andere suchen. Wir wollen es sichtbar machen und deine Kunden dafür belohnen. Zum Start kostenlos."
        knopf="Anfrage schreiben"
      >
        <figure>
          <Image
            src="/fotos/markt.webp"
            width={1200}
            height={800}
            alt="Kisten mit Bohnen, Gurken, Tomaten und Zucchini an einem Marktstand"
            preload
            sizes="(min-width: 1024px) 28rem, 100vw"
            className="aspect-4/3 w-full rounded-2xl object-cover object-right lg:aspect-4/5"
          />
          <figcaption className="mt-2 text-sm text-text-leise">Symbolfoto</figcaption>
        </figure>
      </Auftakt>

      <section aria-labelledby="beispiele" className="border-y border-linie bg-flaeche">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 id="beispiele" className="text-3xl sm:text-5xl">
            Ist dein Laden dabei?
          </h2>
          <p className="mt-4 max-w-prose text-lg text-text-leise">
            Ein paar Beispiele aus dem Handel. Dein Laden muss nicht nur grüne Produkte führen. Es zählt, was gekauft wird.
          </p>
          <dl className="mt-8 border-t border-linie">
            {beispiele.map(({ laden, einkauf }) => (
              <div key={laden} className="grid gap-x-10 gap-y-1 border-b border-linie py-5 md:grid-cols-[1fr_1.6fr] md:items-baseline">
                <dt className="font-display text-2xl font-bold">{laden}</dt>
                <dd className="text-lg text-text-leise">{einkauf}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="gruene-produkte" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="gruene-produkte" className="text-3xl sm:text-5xl">
          Was als grünes Produkt zählt
        </h2>
        <p className="mt-4 max-w-prose text-lg text-text-leise">Ein Produkt zählt, wenn mindestens ein Punkt zutrifft.</p>
        <ul className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">
          {kriterien.map(({ titel, text }) => (
            <li key={titel}>
              <h3 className="text-2xl">{titel}</h3>
              <p className="mt-1.5 max-w-prose text-lg text-text-leise">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-prose text-lg">
          Die Liste ist ein erster Stand und noch nicht endgültig. Du bist unsicher, ob dein Laden passt? Schreib uns trotzdem.
        </p>
      </section>

      <section aria-labelledby="bausteine" className="border-t border-linie">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 id="bausteine" className="text-3xl sm:text-5xl">
            Was du davon hast
          </h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-12">
            <Baustein titel="Digitale Stempelkarte" hinweis="Bald verfügbar">
              Deine Kunden sammeln Stempel auf dem Handy und kommen wieder. Die Belohnung bestimmst du.
            </Baustein>
            <Baustein titel="Leaves" hinweis="Geplant">
              Wer bei dir ein grünes Produkt kauft, sammelt Leaves. So lohnt sich die Wahl auch für deine Kunden.
            </Baustein>
            <Baustein titel="Ein Konto für alle Läden" hinweis="Geplant">
              Wer in einem anderen Laden sammelt, findet auch zu dir.
            </Baustein>
          </div>
        </div>
      </section>

      <AnfrageAbschnitt
        gruppe="laeden"
        art="laden"
        titel="Mach mit"
        text="Schreib uns kurz, wer du bist. Wir melden uns persönlich. Anmelden kann sich jeder, egal wo."
      />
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
