import Image from "next/image";
import Link from "next/link";
import { einstiege } from "@/shared/gruppen";
import { marke } from "@/shared/marke";

export function Kopf() {
  return (
    <header className="tinte riss-unten pb-[clamp(28px,4vw,60px)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3 font-display text-xl font-extrabold [font-stretch:112%]">
          {/* Auf Papier, weil das dunkle K auf Tannengrün verschwindet. Der Name steht daneben, darum ist das Logo für Screenreader leer. */}
          <span className="bogen -my-1 -rotate-3 bg-text px-3 py-2">
            <Image src={marke.logo.src} width={marke.logo.breite} height={marke.logo.hoehe} alt="" unoptimized loading="eager" className="h-10 w-auto" />
          </span>
          {marke.name}
        </Link>
        <nav aria-label="Hauptmenü">
          <ul className="flex flex-wrap gap-x-5 sm:gap-x-7">
            {einstiege().map((gruppe) => (
              <li key={gruppe.adresse}>
                <Link href={gruppe.adresse} className="inline-block py-2 font-semibold decoration-gruen-hell decoration-3 underline-offset-6 hover:underline">
                  {gruppe.titel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
