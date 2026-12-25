import Link from "next/link";
import { marke } from "@/shared/marke";

const rechtliches = [
  { adresse: "/impressum", text: "Impressum" },
  { adresse: "/datenschutz/website", text: "Datenschutz" },
  { adresse: "/nutzungsbedingungen", text: "Nutzungsbedingungen" },
  { adresse: "/support", text: "Hilfe" },
];

export function Fuss() {
  return (
    <footer className="bg-gruen text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-bold">{marke.name}</p>
        <nav aria-label="Rechtliches und Hilfe">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {rechtliches.map(({ adresse, text }) => (
              <li key={adresse}>
                <Link href={adresse} className="underline underline-offset-4">
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a href={`mailto:${marke.kontakt}`} className="underline underline-offset-4">
          {marke.kontakt}
        </a>
      </div>
    </footer>
  );
}
