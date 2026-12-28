"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { knopf } from "@/shared/gestaltung/knopf";
import { aufDieWarteliste, type Stand } from "./aktion";
import { einwilligung } from "./einwilligung";

const eingaben = [
  { feld: "email", beschriftung: "E-Mail", typ: "email", autoComplete: "email", maxLength: 254 },
  { feld: "plz", beschriftung: "Postleitzahl", typ: "text", autoComplete: "postal-code", maxLength: 5, freiwillig: true },
] as const;

export function WartelisteFormular() {
  const [stand, sende, laeuft] = useActionState<Stand, FormData>(aufDieWarteliste, { gesendet: false });
  const formular = useRef<HTMLFormElement>(null);
  const danke = useRef<HTMLHeadingElement>(null);

  // Nach dem Absenden dorthin, wo es weitergeht: Bestätigung oder erstes falsches Feld.
  useEffect(() => {
    if (stand.gesendet) danke.current?.focus();
    else formular.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [stand]);

  if (stand.gesendet) {
    return (
      <div className="border-t-4 border-gruen-hell pt-6">
        <h3 ref={danke} tabIndex={-1} className="text-2xl sm:text-3xl">
          Schau in dein Postfach.
        </h3>
        <p className="mt-3 text-lg text-text-leise">
          Wir haben dir eine E-Mail geschickt. Öffne den Link darin und bestätige deine Anmeldung, dann stehst du auf der
          Warteliste.
        </p>
        <p className="mt-3 text-lg font-semibold">
          Hinweis: Schau zur Sicherheit auch in deinem Spam-Ordner nach, falls die E-Mail nicht sofort ankommt (oder trag dich
          in zehn Minuten noch einmal ein).
        </p>
      </div>
    );
  }

  return (
    <form ref={formular} action={sende} noValidate className="grid gap-5 sm:grid-cols-[2fr_1fr]">
      <div hidden>
        <label>
          Bitte leer lassen
          <input name="zusatz" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {eingaben.map(({ feld, beschriftung, typ, autoComplete, maxLength, ...rest }) => {
        const freiwillig = "freiwillig" in rest;
        const fehler = stand.feldfehler?.[feld];
        return (
          <div key={feld}>
            <label htmlFor={feld} className="font-semibold">
              {beschriftung}
              {freiwillig && <span className="font-normal text-text-leise"> (freiwillig)</span>}
            </label>
            <input
              id={feld}
              name={feld}
              type={typ}
              inputMode={feld === "plz" ? "numeric" : undefined}
              autoComplete={autoComplete}
              maxLength={maxLength}
              required={!freiwillig}
              defaultValue={stand.angaben?.[feld]}
              aria-invalid={fehler ? true : undefined}
              aria-describedby={fehler ? `${feld}-fehler` : undefined}
              className="mt-1.5 block h-12 w-full border-2 border-rand bg-flaeche px-3.5 text-base aria-invalid:border-fehler"
            />
            {fehler && (
              <p id={`${feld}-fehler`} className="mt-1.5 font-medium text-fehler">
                {fehler}
              </p>
            )}
          </div>
        );
      })}

      <div className="grid gap-2 text-text-leise sm:col-span-2">
        <p data-testid="einwilligung">{einwilligung.text}</p>
        <p>
          Mehr dazu in der{" "}
          <Link href="/datenschutz/website" className="text-gruen underline underline-offset-4">
            Datenschutzerklärung
          </Link>
          .
        </p>
      </div>
      {stand.meldung && (
        <p role="alert" className="font-medium text-fehler sm:col-span-2">
          {stand.meldung}
        </p>
      )}
      <button
        type="submit"
        disabled={laeuft}
        className={`${knopf} sm:col-span-2 sm:justify-self-start`}
      >
        {laeuft ? "Wird gesendet …" : "Auf die Warteliste"}
      </button>
    </form>
  );
}
