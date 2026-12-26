import { AnfrageFormular } from "./formular";
import type { Formularart } from "./pruefung";

type Props = { gruppe: string; art: Formularart; titel: string; text: string };

/** Letzter Abschnitt einer Unterseite: Einladung und Formular. Sprungziel ist `#anfrage`. */
export function AnfrageAbschnitt({ gruppe, art, titel, text }: Props) {
  return (
    <section id="anfrage" aria-labelledby="anfrage-titel" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="grid gap-8 border-t-2 border-text pt-12 sm:pt-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 id="anfrage-titel" className="titel-2">
            {titel}
          </h2>
          <p className="mt-4 max-w-prose text-lg text-text-leise">{text}</p>
        </div>
        <AnfrageFormular gruppe={gruppe} art={art} />
      </div>
    </section>
  );
}
