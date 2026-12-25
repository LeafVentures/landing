import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { bestaetige, linkstand } from "@/features/warteliste";
import { marke } from "@/shared/marke";

export const metadata: Metadata = {
  title: "Anmeldung bestätigen",
  robots: { index: false },
  // Die Adresse enthält das Token.
  referrer: "no-referrer",
};

const knopf =
  "inline-flex h-13 items-center rounded-md bg-gruen px-7 text-lg font-bold text-white transition-colors hover:bg-text focus-visible:outline-gruen";

export default async function Bestaetigen({ searchParams }: { searchParams: Promise<{ t?: string | string[]; gescheitert?: string }> }) {
  const { t, gescheitert } = await searchParams;
  const token = typeof t === "string" ? t : "";

  switch (await linkstand(token)) {
    case "offen":
      return (
        <Seite titel="Nur noch ein Klick." text={`Bestätige, dass du auf die Warteliste von ${marke.name} möchtest.`}>
          <form action={bestaetige}>
            <input type="hidden" name="t" value={token} />
            {gescheitert && (
              <p role="alert" className="mb-5 max-w-prose font-medium text-fehler">
                Das hat gerade nicht geklappt. Versuch es bitte noch einmal. Klappt es nicht? Schreib uns an {marke.kontakt}.
              </p>
            )}
            <button type="submit" className={knopf}>
              Anmeldung bestätigen
            </button>
          </form>
        </Seite>
      );
    case "bestaetigt":
      return (
        <Seite
          titel="Du stehst auf der Warteliste."
          text={`Deine Anmeldung ist bestätigt. Wir schreiben dir, sobald ${marke.name} startet. Du musst nichts weiter tun.`}
        />
      );
    case "ungueltig":
      return (
        <Seite
          titel="Dieser Link gilt nicht mehr."
          text="Er ist abgelaufen oder unvollständig, oder es gibt schon einen neueren. Trag dich noch einmal ein, dann bekommst du einen neuen Link."
        >
          <Link href="/nutzer#warteliste" className={knopf}>
            Neu eintragen
          </Link>
        </Seite>
      );
    case "gestoert":
      return (
        <Seite
          titel="Das hat gerade nicht geklappt."
          text={`Öffne den Link aus der E-Mail in ein paar Minuten noch einmal. Klappt es nicht? Schreib uns an ${marke.kontakt}.`}
        />
      );
  }
}

function Seite({ titel, text, children }: { titel: string; text: string; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="text-4xl text-gruen sm:text-6xl">{titel}</h1>
      <p className="mt-6 max-w-prose text-lg text-text-leise sm:text-xl">{text}</p>
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}
