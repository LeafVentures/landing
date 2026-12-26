import Link from "next/link";
import type { ReactNode } from "react";
import { marke } from "@/shared/marke";

const rechtliches = [
  { adresse: "/impressum", text: "Impressum" },
  { adresse: "/datenschutz/website", text: "Datenschutz" },
  { adresse: "/nutzungsbedingungen", text: "Nutzungsbedingungen" },
  { adresse: "/support", text: "Hilfe" },
];

/** `children` steht über Name, Links und Kontakt. */
export function Fuss({ children }: { children?: ReactNode }) {
  return (
    <footer className="tinte riss-oben pt-(--riss)">
      {children && <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8">{children}</div>}
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-display text-xl font-extrabold [font-stretch:112%]">{marke.name}</p>
        <nav aria-label="Rechtliches und Hilfe">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {rechtliches.map(({ adresse, text }) => (
              <li key={adresse}>
                <Link href={adresse} className="underline decoration-gruen-hell decoration-2 underline-offset-4">
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a href={`mailto:${marke.kontakt}`} className="underline decoration-gruen-hell decoration-2 underline-offset-4">
          {marke.kontakt}
        </a>
      </div>
    </footer>
  );
}
