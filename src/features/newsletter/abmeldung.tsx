"use client";

import { useActionState } from "react";
import { knopf, Meldeseite } from "@/shared/gestaltung";
import { marke } from "@/shared/marke";
import { meldeAb } from "./abmelden";

const kontakt = (
  <a href={`mailto:${marke.kontakt}`} className="text-gruen underline underline-offset-4">
    {marke.kontakt}
  </a>
);

/** Abgemeldet wird per Knopf, nicht beim Öffnen: Mail-Programme rufen Links vorab auf. */
export function Abmeldung({ token }: { token: string }) {
  const [stand, sende, laeuft] = useActionState(meldeAb, "bereit");

  if (!token) {
    return (
      <Meldeseite
        titel="Newsletter abmelden"
        text={<>Öffne dafür den Abmeldelink, er steht am Ende jeder Newsletter-E-Mail. Du findest ihn nicht? Schreib uns an {kontakt}, dann melden wir dich ab.</>}
      />
    );
  }
  if (stand === "abgemeldet") {
    return (
      <Meldeseite
        titel="Du bist abgemeldet."
        text={`Du bekommst keinen Newsletter von ${marke.name} mehr. Stehst du auf der Warteliste, bleibst du dort eingetragen.`}
      />
    );
  }
  if (stand === "ungueltig") {
    return (
      <Meldeseite
        titel="Dieser Abmeldelink ist ungültig."
        text={<>Vielleicht fehlt ein Teil der Adresse. Öffne den Link noch einmal direkt aus der E-Mail. Klappt es nicht? Schreib uns an {kontakt}, dann melden wir dich ab.</>}
      />
    );
  }
  return (
    <Meldeseite
      titel="Newsletter abmelden"
      text={`Möchtest du den Newsletter von ${marke.name} abbestellen? Das betrifft nur den Newsletter, nicht die Warteliste.`}
    >
      <form action={sende}>
        <input type="hidden" name="t" value={token} />
        {stand === "gescheitert" && (
          <p role="alert" className="mb-5 max-w-prose font-medium text-fehler">
            Das hat gerade nicht geklappt. Versuch es bitte noch einmal. Klappt es nicht? Schreib uns an {marke.kontakt}.
          </p>
        )}
        <button type="submit" disabled={laeuft} className={knopf}>
          Newsletter abmelden
        </button>
      </form>
    </Meldeseite>
  );
}
