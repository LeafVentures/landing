import Image from "next/image";
import Link from "next/link";
import { einstiege } from "@/shared/gruppen";
import { marke } from "@/shared/marke";

export function Kopf() {
  return (
    <header className="border-b border-linie bg-flaeche">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3 font-display text-xl font-bold">
          {/* Der Name steht daneben, darum ist das Logo für Screenreader leer. */}
          <Image src={marke.logo.src} width={marke.logo.breite} height={marke.logo.hoehe} alt="" unoptimized loading="eager" className="h-9 w-auto" />
          {marke.name}
        </Link>
        <nav aria-label="Hauptmenü">
          <ul className="flex flex-wrap gap-x-6">
            {einstiege().map((gruppe) => (
              <li key={gruppe.adresse}>
                <Link href={gruppe.adresse} className="inline-block py-2 font-medium underline-offset-6 hover:text-gruen hover:underline">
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
