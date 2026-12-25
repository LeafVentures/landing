"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { sendeAnfrage, type Stand } from "./aktion";
import { felder, maxLaenge, type Feld, type Formularart } from "./pruefung";

const eingaben: Record<Feld, { beschriftung: string; typ?: string; autoComplete: string; freiwillig?: boolean }> = {
  name: { beschriftung: "Dein Name", autoComplete: "name" },
  laden: { beschriftung: "Name des Ladens", autoComplete: "organization" },
  ort: { beschriftung: "Ort", autoComplete: "address-level2" },
  firma: { beschriftung: "Firma", autoComplete: "organization" },
  email: { beschriftung: "E-Mail", typ: "email", autoComplete: "email" },
  telefon: { beschriftung: "Telefon", typ: "tel", autoComplete: "tel", freiwillig: true },
  nachricht: { beschriftung: "Nachricht", autoComplete: "off" },
};

const formulare: Record<Formularart, { knopf: string; breit: Feld[] }> = {
  laden: { knopf: "Mitmachen", breit: ["telefon"] },
  gespraech: { knopf: "Gespräch anfragen", breit: ["email", "nachricht"] },
};

/** Formular Laden oder Gespräch. `gruppe` ist die Adresse aus der zentralen Liste ohne `/`, `art` ihre Formularart. */
export function AnfrageFormular({ gruppe, art }: { gruppe: string; art: Formularart }) {
  const { knopf, breit } = formulare[art];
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

      {felder[art].map((feld) => {
        const { beschriftung, typ = "text", autoComplete, freiwillig } = eingaben[feld];
        const fehler = stand.feldfehler?.[feld];
        const attribute = {
          id: feld,
          name: feld,
          autoComplete,
          maxLength: maxLaenge(feld),
          required: !freiwillig,
          defaultValue: stand.angaben?.[feld],
          "aria-invalid": fehler ? true : undefined,
          "aria-describedby": fehler ? `${feld}-fehler` : undefined,
        };
        const aussehen =
          "mt-1.5 block w-full rounded-md border border-rand bg-flaeche px-3.5 text-base aria-invalid:border-2 aria-invalid:border-fehler";
        return (
          <div key={feld} className={breit.includes(feld) ? "sm:col-span-2" : undefined}>
            <label htmlFor={feld} className="font-semibold">
              {beschriftung}
              {freiwillig && <span className="font-normal text-text-leise"> (freiwillig)</span>}
            </label>
            {feld === "nachricht" ? (
              <textarea {...attribute} rows={6} className={`${aussehen} py-2.5`} />
            ) : (
              <input {...attribute} type={typ} className={`${aussehen} h-12`} />
            )}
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
        <Link href="/datenschutz/website" className="text-gruen underline underline-offset-4">
          Datenschutzerklärung
        </Link>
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
        {laeuft ? "Wird gesendet …" : knopf}
      </button>
    </form>
  );
}
