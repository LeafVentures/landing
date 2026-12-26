import Link from "next/link";

type Props = { adresse: string; titel: string; text: string };

/** Einstieg als Zeile eines Aushangs; die ganze Zeile ist der Link. */
export function Einstieg({ adresse, titel, text }: Props) {
  return (
    <Link
      href={adresse}
      className="grid h-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-t-2 border-text py-5 lg:grid-cols-[1.25fr_1fr_auto] lg:py-6"
    >
      <h3 className="text-[clamp(1.35rem,1rem+1.9vw,2.4rem)] leading-tight font-black uppercase [font-stretch:122%]">
        <span className="pinsel-bereit">{titel}</span>
      </h3>
      <p className="col-start-1 text-lg leading-snug text-text-leise lg:col-start-2">{text}</p>
      <svg
        viewBox="0 0 48 24"
        aria-hidden="true"
        className="col-start-2 row-span-2 row-start-1 w-10 fill-none stroke-current stroke-[2.5] lg:col-start-3 lg:row-span-1 lg:w-12"
      >
        <path d="M2 13c14-3 28-2 43-1M34 3c3 4 7 7 11 9-5 2-8 5-10 9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
