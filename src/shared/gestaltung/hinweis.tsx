/** Kennzeichnet Bausteine, die es noch nicht gibt. */
export function Hinweis({ art }: { art: "Geplant" | "Bald verfügbar" }) {
  return (
    <span className="inline-block rounded-full border border-gruen px-3 py-0.5 text-sm font-semibold whitespace-nowrap text-gruen">
      {art}
    </span>
  );
}
