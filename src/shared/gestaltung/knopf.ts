const form =
  "inline-flex min-h-13 items-center justify-center px-6 py-2 text-center font-display font-extrabold [font-stretch:112%] transition-colors disabled:opacity-70";

/** Volle Fläche: der wichtigste Schritt einer Seite. */
export const knopf = `${form} bg-text text-grund hover:bg-gruen hover:text-white`;

/** Nur ein Rahmen: der zweite Weg daneben. */
export const knopfZwei = `${form} border-2 border-text hover:bg-text hover:text-grund`;
