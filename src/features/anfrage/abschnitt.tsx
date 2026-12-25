import { AnfrageFormular } from "./formular";
import type { Formularart } from "./pruefung";

type Props = { gruppe: string; art: Formularart; titel: string; text: string };

/** Letzter Abschnitt einer Unterseite: Einladung und Formular. Sprungziel ist `#anfrage`. */
export function AnfrageAbschnitt({ gruppe, art, titel, text }: Props) {
  return (
    <section id="anfrage" aria-labelledby="anfrage-titel" className="border-t border-linie bg-flaeche">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 id="anfrage-titel" className="text-3xl sm:text-5xl">
            {titel}
          </h2>
          <p className="mt-4 max-w-prose text-lg text-text-leise">{text}</p>
        </div>
        <AnfrageFormular gruppe={gruppe} art={art} />
      </div>
    </section>
  );
}
