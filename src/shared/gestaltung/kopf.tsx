import Image from "next/image";
import Link from "next/link";
import { marke } from "@/shared/marke";

export function Kopf() {
  return (
    <header className="border-b border-linie bg-flaeche">
      <div className="mx-auto flex max-w-6xl items-center px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3 text-xl font-bold tracking-tight">
          {/* Der Name steht daneben, darum ist das Logo für Screenreader leer. */}
          <Image src={marke.logo.src} width={marke.logo.breite} height={marke.logo.hoehe} alt="" unoptimized loading="eager" className="h-9 w-auto" />
          {marke.name}
        </Link>
      </div>
    </header>
  );
}
