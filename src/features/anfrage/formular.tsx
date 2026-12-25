"use client";

import { useActionState, useEffect, useRef } from "react";
import { marke } from "@/shared/marke";
import { sendeAnfrage, type Stand } from "./aktion";
import { felder, MAX_LAENGE, type Feld } from "./pruefung";

const eingaben: Record<Feld, { beschriftung: string; typ?: string; autoComplete: string; freiwillig?: boolean }> = {
  name: { beschriftung: "Dein Name", autoComplete: "name" },
  laden: { beschriftung: "Name des Ladens", autoComplete: "organization" },
  ort: { beschriftung: "Ort", autoComplete: "address-level2" },
  email: { beschriftung: "E-Mail", typ: "email", autoComplete: "email" },
  telefon: { beschriftung: "Telefon", typ: "tel", autoComplete: "tel", freiwillig: true },
};

/** Formular Laden. `gruppe` ist die Adresse aus der zentralen Liste ohne `/`. */
export function AnfrageFormular({ gruppe }: { gruppe: string }) {
  const [stand, sende, laeuft] = useActionState<Stand, FormData>(sendeAnfrage, { gesendet: false });
  const formular = useRef<HTMLFormElement>(null);
  const danke = useRef<HTMLHeadingElement>(null);

  // Nach dem Absenden dorthin, wo es weitergeht: Bestätigung oder erstes falsches Feld.
  useEffect(() => {
    if (stand.gesendet) danke.current?.focus();
    else formular.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [stand]);

  if (stand.gesendet) {
    return (
      <div className="border-t-4 border-gruen pt-6">
        <h3 ref={danke} tabIndex={-1} className="text-3xl">
          Danke, deine Anfrage ist da.
        </h3>
        <p className="mt-3 text-lg text-text-leise">Wir melden uns persönlich bei dir. Du musst nichts weiter tun.</p>
      </div>
    );
  }

  return (
    <form ref={formular} action={sende} noValidate className="grid gap-5 sm:grid-cols-2">
      <input type="hidden" name="gruppe" value={gruppe} />
      <div hidden>
        <label>
          Bitte leer lassen
          <input name="zusatz" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {felder.map((feld) => {
        const { beschriftung, typ = "text", autoComplete, freiwillig } = eingaben[feld];
        const fehler = stand.feldfehler?.[feld];
        return (
          <div key={feld} className="sm:last-of-type:col-span-2">
            <label htmlFor={feld} className="font-semibold">
              {beschriftung}
              {freiwillig && <span className="font-normal text-text-leise"> (freiwillig)</span>}
            </label>
            <input
              id={feld}
              name={feld}
              type={typ}
              autoComplete={autoComplete}
              maxLength={MAX_LAENGE}
              required={!freiwillig}
              defaultValue={stand.angaben?.[feld]}
              aria-invalid={fehler ? true : undefined}
              aria-describedby={fehler ? `${feld}-fehler` : undefined}
              className="mt-1.5 block h-12 w-full rounded-md border border-rand bg-flaeche px-3.5 text-base aria-invalid:border-2 aria-invalid:border-fehler"
            />
            {fehler && (
              <p id={`${feld}-fehler`} className="mt-1.5 font-medium text-fehler">
                {fehler}
              </p>
            )}
          </div>
        );
      })}

      <p className="text-text-leise sm:col-span-2">
        Wir nutzen deine Angaben nur, um deine Anfrage zu beantworten. Mehr dazu in der{" "}
        <a href={`https://${marke.domain}/datenschutz`} className="text-gruen underline underline-offset-4">
          Datenschutzerklärung
        </a>
        .
      </p>
      {stand.meldung && (
        <p role="alert" className="font-medium text-fehler sm:col-span-2">
          {stand.meldung}
        </p>
      )}
      <button
        type="submit"
        disabled={laeuft}
        className="h-13 rounded-md bg-gruen px-7 text-lg font-bold text-white transition-colors hover:bg-text disabled:opacity-70 sm:col-span-2 sm:justify-self-start"
      >
        {laeuft ? "Wird gesendet …" : "Mitmachen"}
      </button>
    </form>
  );
}
