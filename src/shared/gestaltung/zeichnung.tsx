import type { ReactNode } from "react";

export type Motiv = "tasse" | "korb" | "buegel";

const motive: Record<Motiv, ReactNode> = {
  tasse: <path d="M14 38h50l-4 34c-1 8-6 12-14 12H33c-8 0-13-4-14-12zM63 46c16-6 24 2 20 12-3 9-13 12-22 10M29 28c-6-8 6-11 0-20M46 28c-6-8 6-11 0-20" />,
  korb: <path d="M10 46h80l-9 38H19zM24 46l14-28M76 46 62 18M34 56l3 20M50 56v20M66 56l-3 20" />,
  buegel: <path d="M41 25c0-14 20-14 19 0-1 8-10 7-10 16L9 69c-5 4-3 9 3 9h76c6 0 8-5 3-9L50 41" />,
};

/** Kleine Skizze in Stiftgrün, zweimal nachgezogen. Schmuck, darum für Screenreader leer. */
export function Zeichnung({ motiv, className }: { motiv: Motiv; className?: string }) {
  return (
    <svg viewBox="0 0 100 92" aria-hidden="true" className={`fill-none stroke-gruen-hell ${className ?? ""}`} strokeLinecap="round" strokeLinejoin="round">
      {[3, 11].map((saat) => (
        <g key={saat} filter={`url(#hand-${motiv}-${saat})`} strokeWidth={saat === 3 ? 3 : 1.8}>
          <filter id={`hand-${motiv}-${saat}`} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={saat} />
            <feDisplacementMap in="SourceGraphic" scale={saat === 3 ? 5 : 12} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          {motive[motiv]}
        </g>
      ))}
    </svg>
  );
}
