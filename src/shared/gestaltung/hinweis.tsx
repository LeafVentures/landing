/** Kennzeichnet Bausteine, die es noch nicht gibt: von Hand geschrieben und eingekreist. Übernimmt die Schriftfarbe der Umgebung. */
export function Hinweis({ art }: { art: "Geplant" | "Bald verfügbar" }) {
  return (
    <span className="relative -ml-1 inline-block px-4 py-1.5 font-hand text-xl leading-none whitespace-nowrap">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full overflow-visible fill-none stroke-gruen-hell stroke-[2.5]">
        <path
          d="M63 3C35-1 4 6 2 20c-2 15 34 19 58 17 23-2 39-9 38-19C97 5 66 1 38 4 26 5 16 8 10 12"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="relative">{art}</span>
    </span>
  );
}
