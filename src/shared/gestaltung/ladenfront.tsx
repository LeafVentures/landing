import Link from "next/link";

type Props = { adresse: string; titel: string; text: string; markise: "gruen" | "aprikose" };

/** Einstieg als kleiner Laden mit Markise; die ganze Front ist der Link. */
export function Ladenfront({ adresse, titel, text, markise }: Props) {
  const farbe = markise === "gruen" ? "bg-gruen" : "bg-aprikose";
  return (
    <Link href={adresse} className="group flex h-full flex-col focus-visible:outline-gruen">
      <div aria-hidden="true" className="relative z-10 flex h-12 origin-top transition-transform duration-300 ease-out group-hover:scale-y-125">
        {Array.from({ length: 7 }, (_, bahn) => (
          <span key={bahn} className={`flex-1 rounded-b-full ${bahn % 2 ? "bg-linie" : farbe}`} />
        ))}
      </div>
      <div className="mx-2 -mt-6 grid flex-1 grid-cols-[1fr_auto] content-start gap-x-4 bg-flaeche px-5 pt-11 pb-6 transition-colors group-hover:bg-gruen group-hover:text-white lg:flex lg:flex-col">
        <h3 className="text-2xl">{titel}</h3>
        <p className="col-start-1 mt-2 text-lg leading-snug lg:mb-6">{text}</p>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="col-start-2 row-span-2 row-start-1 size-8 self-center fill-none stroke-current stroke-2 transition-transform duration-300 ease-out group-hover:translate-x-1.5 lg:mt-auto lg:self-start"
        >
          <path d="M4 12h16M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </Link>
  );
}
