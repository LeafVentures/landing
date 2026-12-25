/** Nummerierter Ablauf. */
export function Schritte({ schritte }: { schritte: { titel: string; text: string }[] }) {
  return (
    <ol className="mt-8 grid gap-7">
      {schritte.map((schritt, index) => (
        <li key={schritt.titel} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
          <span aria-hidden="true" className="font-display text-4xl leading-none font-bold text-gruen">
            {index + 1}
          </span>
          <div>
            <h3 className="text-2xl">{schritt.titel}</h3>
            <p className="mt-1.5 max-w-prose text-lg text-text-leise">{schritt.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
