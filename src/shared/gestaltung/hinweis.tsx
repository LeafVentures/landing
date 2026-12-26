/** Kennzeichnet Bausteine, die es noch nicht gibt. Übernimmt die Schriftfarbe der Umgebung. */
export function Hinweis({ art }: { art: "Geplant" | "Bald verfügbar" }) {
  return (
    <span className="inline-block rounded-full border border-current px-3 py-0.5 text-sm font-semibold whitespace-nowrap">
      {art}
    </span>
  );
}
