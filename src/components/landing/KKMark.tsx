import { useId } from "react";

const K =
  "M0 6Q0 0 6 0H20Q26 0 26 6V46L56 5Q60 0 66 0H84Q95 0 88 9L50 57L90 111Q96 120 85 120H69Q63 120 59 115L26 70V114Q26 120 20 120H6Q0 120 0 114Z";

/** KlimaKarma-Zeichen: zwei überlappende K. Rein dekorativ, der Name steht daneben. */
export function KKMark({ className }: { className?: string }) {
  const clipId = useId();
  return (
    <svg viewBox="0 0 160 138" className={className} aria-hidden>
      <clipPath id={clipId}>
        <path d={K} />
      </clipPath>
      <g transform="translate(25,0) skewX(-10)">
        <path d={K} transform="translate(38,18)" fill="#0A7F45" />
        <path d={K} fill="#00E676" />
        <g clipPath={`url(#${clipId})`}>
          <path d={K} transform="translate(38,18)" fill="#05B25C" />
        </g>
      </g>
    </svg>
  );
}
