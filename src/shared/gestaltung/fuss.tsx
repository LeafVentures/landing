import { marke } from "@/shared/marke";

export function Fuss() {
  return (
    <footer className="bg-gruen text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-bold">{marke.name}</p>
        <a href={`mailto:${marke.kontakt}`} className="underline underline-offset-4">
          {marke.kontakt}
        </a>
      </div>
    </footer>
  );
}
