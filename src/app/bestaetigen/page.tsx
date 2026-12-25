import type { Metadata } from "next";
import Link from "next/link";
import { bestaetige } from "@/features/warteliste";
import { Bestaetigungsseite, type Suche } from "@/shared/double-opt-in";
import { knopf } from "@/shared/gestaltung";
import { marke } from "@/shared/marke";

export const metadata: Metadata = {
  title: "Anmeldung bestätigen",
  robots: { index: false },
  // Die Adresse enthält das Token, andere Seiten bekommen sie nicht. `no-referrer` ließe das Formular ohne JavaScript scheitern.
  referrer: "same-origin",
};

export default function Bestaetigen({ searchParams }: { searchParams: Suche }) {
  return (
    <Bestaetigungsseite
      liste="warteliste"
      suche={searchParams}
      bestaetige={bestaetige}
      offen={{ text: `Bestätige, dass du auf die Warteliste von ${marke.name} möchtest.`, knopf: "Anmeldung bestätigen" }}
      bestaetigt={{
        titel: "Du stehst auf der Warteliste.",
        text: `Deine Anmeldung ist bestätigt. Wir schreiben dir, sobald ${marke.name} startet. Du musst nichts weiter tun.`,
      }}
      neu={{
        text: "Trag dich noch einmal ein, dann bekommst du einen neuen Link.",
        link: (
          <Link href="/nutzer#warteliste" className={knopf}>
            Neu eintragen
          </Link>
        ),
      }}
    />
  );
}
