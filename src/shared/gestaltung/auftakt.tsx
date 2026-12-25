import type { ReactNode } from "react";

type Props = { titel: string; text: string; knopf: string; ziel?: `#${string}`; children: ReactNode };

/** Erster Abschnitt einer Unterseite: Nutzen, Knopf zum Formular (`ziel`) und daneben ein Bild oder Schaubild. */
export function Auftakt({ titel, text, knopf, ziel = "#anfrage", children }: Props) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <div>
        <h1 className="text-5xl text-gruen sm:text-7xl">{titel}</h1>
        <p className="mt-6 max-w-prose text-lg text-text-leise sm:text-xl">{text}</p>
        <a
          href={ziel}
          className="mt-8 inline-flex h-13 items-center rounded-md bg-gruen px-7 text-lg font-bold text-white transition-colors hover:bg-text focus-visible:outline-gruen"
        >
          {knopf}
        </a>
      </div>
      {children}
    </section>
  );
}
