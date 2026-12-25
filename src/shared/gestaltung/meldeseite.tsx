import type { ReactNode } from "react";

export const knopf =
  "inline-flex h-13 items-center rounded-md bg-gruen px-7 text-lg font-bold text-white transition-colors hover:bg-text focus-visible:outline-gruen disabled:opacity-70";

/** Kurze Seite mit einer Aussage und dem nächsten Schritt, zum Beispiel nach dem Klick auf einen Link aus einer E-Mail. */
export function Meldeseite({ titel, text, children }: { titel: string; text: ReactNode; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="text-4xl text-gruen sm:text-6xl">{titel}</h1>
      <p className="mt-6 max-w-prose text-lg text-text-leise sm:text-xl">{text}</p>
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}
