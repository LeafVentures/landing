import type { Metadata } from "next";
import { bestaetige } from "@/features/newsletter";
import { Bestaetigungsseite, type Suche } from "@/shared/double-opt-in";
import { knopf } from "@/shared/gestaltung";
import { marke } from "@/shared/marke";

export const metadata: Metadata = {
  title: "Newsletter bestätigen",
  robots: { index: false },
  // Die Adresse enthält das Token, andere Seiten bekommen sie nicht. `no-referrer` ließe das Formular ohne JavaScript scheitern.
  referrer: "same-origin",
};

export default function NewsletterBestaetigen({ searchParams }: { searchParams: Suche }) {
  return (
    <Bestaetigungsseite
      liste="newsletter"
      suche={searchParams}
      bestaetige={bestaetige}
      offen={{ text: `Bestätige, dass du den Newsletter von ${marke.name} bekommen möchtest.`, knopf: "Bestellung bestätigen" }}
      bestaetigt={{
        titel: "Du bekommst den Newsletter.",
        text: "Deine Bestellung ist bestätigt. Abbestellen kannst du jederzeit, der Link steht am Ende jeder Newsletter-E-Mail.",
      }}
      neu={{
        text: "Bestell den Newsletter noch einmal, dann bekommst du einen neuen Link.",
        link: (
          <a href="#newsletter" className={knopf}>
            Neu bestellen
          </a>
        ),
      }}
    />
  );
}
