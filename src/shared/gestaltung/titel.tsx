type Props = { text: string; betont?: string; zieht?: boolean };

/** Text einer Überschrift; `betont` ist ihr Ende und steht auf dem Pinselstrich. `zieht` malt ihn beim Laden. */
export function Titel({ text, betont, zieht }: Props) {
  if (!betont) return text;
  return (
    <>
      {text} <span className={`pinsel ${zieht ? "pinsel-zieht" : ""}`}>{betont}</span>
    </>
  );
}
