import Image from "next/image";
import { marke } from "@/shared/marke";

const FELDER = 8;
const GESTEMPELT = 5;

/** Schaubild einer digitalen Stempelkarte; der letzte Stempel kommt beim Laden dazu. */
export function Stempelkarte() {
  return (
    <figure>
      <div
        role="img"
        aria-label="Beispiel einer digitalen Stempelkarte: einige Felder sind gestempelt, am Ende wartet die Belohnung."
        className="rounded-2xl bg-gruen p-5 text-white shadow-[0_18px_40px_-18px_rgb(16_35_26/0.55)] sm:p-7"
      >
        <p className="font-display text-2xl font-bold">Dein Café</p>
        <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-3.5">
          {Array.from({ length: FELDER }, (_, feld) => (
            <div
              key={feld}
              className={`grid aspect-square place-items-center rounded-full ${feld < GESTEMPELT ? "bg-white" : "border-2 border-dashed border-white/60"}`}
            >
              {feld < GESTEMPELT && (
                <Image
                  src={marke.logo.src}
                  width={marke.logo.breite}
                  height={marke.logo.hoehe}
                  alt=""
                  unoptimized
                  className={`w-3/5 -rotate-6 ${feld === GESTEMPELT - 1 ? "stempel" : ""}`}
                />
              )}
            </div>
          ))}
        </div>
        <p className="mt-5 text-lg">Karte voll? Dann gibt es deine Belohnung.</p>
      </div>
      <figcaption className="mt-3 text-sm text-text-leise">Beispiel. So kann deine Karte aussehen.</figcaption>
    </figure>
  );
}
