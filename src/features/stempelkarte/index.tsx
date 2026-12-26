import Image from "next/image";
import { marke } from "@/shared/marke";

const STEMPEL = 8;
const GESTEMPELT = 5;
/** Von Hand gestempelt sitzt keiner gerade. */
const drehung = ["-rotate-12", "rotate-6", "-rotate-3", "rotate-12", "-rotate-6"];

/** Schaubild einer digitalen Stempelkarte auf dem Handy; der letzte Stempel kommt beim Laden dazu. */
export function Stempelkarte() {
  return (
    <div
      role="img"
      aria-label="Beispiel einer digitalen Stempelkarte auf dem Handy: einige Felder sind gestempelt, am Ende wartet die Belohnung."
      className="mx-auto w-full max-w-72 rounded-[2.75rem] bg-text p-2.5 text-text shadow-[0_30px_50px_-20px_rgb(18_38_31/0.6)]"
    >
      <div className="rounded-[2.2rem] bg-flaeche px-4 pt-3 pb-6">
        <div className="mx-auto h-1.5 w-16 rounded-full bg-linie" />
        <p className="mt-5 px-1 text-2xl leading-tight font-bold">Dein Café</p>
        <p className="px-1 text-text-leise">Deine Stempelkarte</p>
        <div className="mt-4 grid grid-cols-3 gap-2.5 rounded-3xl bg-gruen p-4">
          {Array.from({ length: STEMPEL }, (_, feld) => (
            <Feld key={feld} gestempelt={feld < GESTEMPELT} drehung={drehung[feld]} neu={feld === GESTEMPELT - 1} />
          ))}
          <Belohnung />
        </div>
        <p className="mt-4 px-1 text-lg leading-snug font-semibold">Noch {STEMPEL - GESTEMPELT} Stempel bis zu deiner Belohnung</p>
        <p className="mt-2 px-1 text-sm text-text-leise">Beispiel. So kann deine Karte aussehen.</p>
      </div>
    </div>
  );
}

/** Kurze Reihe aus vier Stempeln und der Belohnung; zeigt neben einem Schritt, wie voll die Karte ist. */
export function Stempelreihe({ gestempelt }: { gestempelt: 1 | 3 | 4 }) {
  return (
    <div aria-hidden="true" className="grid max-w-80 grid-cols-5 gap-2 rounded-full bg-gruen p-2.5">
      {Array.from({ length: 4 }, (_, feld) => (
        <Feld key={feld} gestempelt={feld < gestempelt} drehung={drehung[feld]} />
      ))}
      <Belohnung erreicht={gestempelt === 4} />
    </div>
  );
}

function Feld({ gestempelt, drehung, neu }: { gestempelt: boolean; drehung?: string; neu?: boolean }) {
  if (!gestempelt) return <div className="aspect-square rounded-full border-2 border-dashed border-white/50" />;
  return (
    <div className="grid aspect-square place-items-center rounded-full bg-white">
      <div className={`w-3/5 ${drehung}`}>
        <Image
          src={marke.logo.src}
          width={marke.logo.breite}
          height={marke.logo.hoehe}
          alt=""
          unoptimized
          className={`h-auto w-full ${neu ? "stempel" : ""}`}
        />
      </div>
    </div>
  );
}

function Belohnung({ erreicht = false }: { erreicht?: boolean }) {
  return (
    <div
      className={`grid aspect-square place-items-center rounded-full border-2 border-aprikose ${erreicht ? "bg-aprikose text-text" : "text-aprikose"}`}
    >
      <svg viewBox="0 0 24 24" className="w-3/5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10.5h1.5a2.75 2.75 0 0 1 0 5.5H16M8 3v2.5M12 3v2.5" />
      </svg>
    </div>
  );
}
