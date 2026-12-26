import type { ReactNode } from "react";
import { knopf as knopfstil } from "./knopf";
import { Titel } from "./titel";

type Props = { titel: string; betont: string; text: string; knopf: string; ziel?: `#${string}`; children: ReactNode };

/** Erster Abschnitt einer Unterseite: Nutzen (`betont` ist sein Ende), Knopf zum Formular (`ziel`) und daneben ein Bild oder Schaubild. */
export function Auftakt({ titel, betont, text, knopf, ziel = "#anfrage", children }: Props) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
      <div>
        <h1 className="text-[clamp(1.9rem,1rem+3.6vw,3.4rem)]">
          <Titel text={titel} betont={betont} zieht />
        </h1>
        <p className="mt-6 max-w-prose text-lg text-text-leise sm:text-xl">{text}</p>
        <a href={ziel} className={`${knopfstil} mt-8`}>
          {knopf}
        </a>
      </div>
      {children}
    </section>
  );
}
