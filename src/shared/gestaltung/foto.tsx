import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  breite: number;
  hoehe: number;
  /** Seitenverhältnis und Ausschnitt. */
  ausschnitt: string;
  neigung?: string;
  /** Breite des ganzen Bilds, nicht des Ausschnitts: Hochkant aus einem Querformat braucht es fast doppelt so breit. */
  sizes?: string;
  preload?: boolean;
};

/** Symbolfoto als gerissener Abzug mit weißem Rand, von Hand beschriftet. */
export function Foto({ src, alt, breite, hoehe, ausschnitt, neigung = "", sizes = "(min-width: 1024px) 52rem, 115vw", preload }: Props) {
  return (
    <figure className={neigung}>
      <div className="drop-shadow-[0_14px_18px_rgb(0_0_0/0.28)]">
        <div className="bogen bg-flaeche p-[4.5%]">
          <Image src={src} width={breite} height={hoehe} alt={alt} sizes={sizes} preload={preload} className={`w-full object-cover ${ausschnitt}`} />
        </div>
      </div>
      <figcaption className="mt-1 px-[4.5%] text-right font-hand text-xl text-text-leise">Symbolfoto</figcaption>
    </figure>
  );
}
