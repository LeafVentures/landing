import type { ReactNode } from "react";
import { knopf, Meldeseite } from "@/shared/gestaltung";
import { marke } from "@/shared/marke";
import type { Liste } from "./anmelden";
import { linkstand } from "./einloesen";

export type Suche = Promise<{ t?: string | string[]; gescheitert?: string }>;

type Props = {
  liste: Liste;
  suche: Suche;
  bestaetige: (formular: FormData) => Promise<void>;
  offen: { text: string; knopf: string };
  bestaetigt: { titel: string; text: string };
  /** Weg zu einem neuen Link, wenn dieser nicht mehr gilt. */
  neu: { text: string; link: ReactNode };
};

/** Bestätigt wird per Knopf, nicht beim Öffnen: Mail-Programme rufen Links vorab auf. */
export async function Bestaetigungsseite({ liste, suche, bestaetige, offen, bestaetigt, neu }: Props) {
  const { t, gescheitert } = await suche;
  const token = typeof t === "string" ? t : "";

  switch (await linkstand(liste, token)) {
    case "offen":
      return (
        <Meldeseite titel="Nur noch ein Klick." text={offen.text}>
          <form action={bestaetige}>
            <input type="hidden" name="t" value={token} />
            {gescheitert && (
              <p role="alert" className="mb-5 max-w-prose font-medium text-fehler">
                Das hat gerade nicht geklappt. Versuch es bitte noch einmal. Klappt es nicht? Schreib uns an {marke.kontakt}.
              </p>
            )}
            <button type="submit" className={knopf}>
              {offen.knopf}
            </button>
          </form>
        </Meldeseite>
      );
    case "bestaetigt":
      return <Meldeseite {...bestaetigt} />;
    case "ungueltig":
      return (
        <Meldeseite
          titel="Dieser Link gilt nicht mehr."
          text={`Er ist abgelaufen oder unvollständig, oder es gibt schon einen neueren. ${neu.text}`}
        >
          {neu.link}
        </Meldeseite>
      );
    case "gestoert":
      return (
        <Meldeseite
          titel="Das hat gerade nicht geklappt."
          text={`Öffne den Link aus der E-Mail in ein paar Minuten noch einmal. Klappt es nicht? Schreib uns an ${marke.kontakt}.`}
        />
      );
  }
}
