import type { ReactNode } from "react";

/** Kurze Seite mit einer Aussage und dem nächsten Schritt, zum Beispiel nach dem Klick auf einen Link aus einer E-Mail. */
export function Meldeseite({ titel, text, children }: { titel: string; text: ReactNode; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="titel-2 max-w-4xl">{titel}</h1>
      <p className="mt-6 max-w-prose text-lg text-text-leise sm:text-xl">{text}</p>
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}
