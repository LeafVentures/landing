import { marke } from "@/shared/marke";

export default function Startseite() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-32">
      <h1 className="text-4xl font-bold tracking-tight text-gruen sm:text-6xl">{marke.name}</h1>
      <p className="mt-5 max-w-prose text-lg text-text-leise">Hier entsteht unsere neue Webseite.</p>
    </section>
  );
}
