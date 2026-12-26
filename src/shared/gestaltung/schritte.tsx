/** Nummerierter Ablauf. */
export function Schritte({ schritte }: { schritte: { titel: string; text: string }[] }) {
  return (
    <ol className="mt-8 grid gap-9">
      {schritte.map((schritt, index) => (
        <li key={schritt.titel} className="grid grid-cols-[3rem_1fr] gap-x-4">
          <span aria-hidden="true" className="relative -rotate-6 self-start justify-self-start font-hand text-6xl leading-[0.8]">
            {index + 1}
            <svg viewBox="0 0 40 8" className="absolute -bottom-3 -left-1 w-10 fill-none stroke-gruen-hell stroke-3" strokeLinecap="round">
              <path d="M2 5c12-3 24-3 36-2" />
            </svg>
          </span>
          <div>
            <h3 className="text-xl sm:text-2xl">{schritt.titel}</h3>
            <p className="mt-1.5 max-w-prose text-lg text-text-leise">{schritt.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
