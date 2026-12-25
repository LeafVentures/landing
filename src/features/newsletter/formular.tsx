"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { newsletterBestellen, type Stand } from "./aktion";
import { einwilligung } from "./einwilligung";

/** Steht im Fußbereich jeder Seite, auf grünem Grund. */
export function NewsletterFormular() {
  const [stand, sende, laeuft] = useActionState<Stand, FormData>(newsletterBestellen, { gesendet: false });
  const eingabe = useRef<HTMLInputElement>(null);
  const danke = useRef<HTMLParagraphElement>(null);

  // Nach dem Absenden dorthin, wo es weitergeht: Bestätigung oder falsches Feld.
  useEffect(() => {
    if (stand.gesendet) danke.current?.focus();
    else if (stand.feldfehler) eingabe.current?.focus();
  }, [stand]);

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-titel"
      className="grid gap-4 border-b border-white/30 pb-8 lg:grid-cols-[1fr_2fr] lg:gap-16"
    >
      <h2 id="newsletter-titel" className="text-2xl">
        Newsletter
      </h2>
      {stand.gesendet ? (
        <div className="max-w-prose">
          <p ref={danke} tabIndex={-1} className="font-bold">
            Schau in dein Postfach.
          </p>
          <p className="mt-1">
            Wir haben dir eine E-Mail geschickt. Öffne den Link darin und bestätige, dann ist der Newsletter bestellt. Nichts
            angekommen? Sieh im Spam-Ordner nach oder versuch es in zehn Minuten noch einmal.
          </p>
        </div>
      ) : (
        <form action={sende} noValidate>
          <div hidden>
            <label>
              Bitte leer lassen
              <input name="zusatz" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label htmlFor="newsletter-email" className="font-semibold">
            E-Mail für den Newsletter
          </label>
          <div className="mt-1.5 flex flex-col gap-3 sm:flex-row">
            <input
              ref={eingabe}
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              defaultValue={stand.email}
              aria-invalid={stand.feldfehler ? true : undefined}
              aria-describedby={stand.feldfehler ? "newsletter-email-fehler" : undefined}
              className="block h-12 w-full rounded-md border border-rand bg-flaeche px-3.5 text-base text-text focus-visible:outline-white aria-invalid:border-2 aria-invalid:border-fehler sm:max-w-sm"
            />
            <button
              type="submit"
              disabled={laeuft}
              className="h-12 shrink-0 rounded-md bg-flaeche px-5 font-bold text-gruen transition-colors hover:bg-text hover:text-white focus-visible:outline-white disabled:opacity-70"
            >
              {laeuft ? "Wird gesendet …" : "Newsletter bestellen"}
            </button>
          </div>
          {stand.feldfehler && (
            <p id="newsletter-email-fehler" className="mt-2 w-fit rounded-md bg-flaeche px-3 py-1.5 font-medium text-fehler">
              {stand.feldfehler}
            </p>
          )}
          {stand.meldung && (
            <p role="alert" className="mt-2 w-fit max-w-prose rounded-md bg-flaeche px-3 py-1.5 font-medium text-fehler">
              {stand.meldung}
            </p>
          )}
          <div className="mt-3 max-w-prose text-sm">
            <p data-testid="einwilligung-newsletter">{einwilligung.text}</p>
            <p className="mt-1">
              Mehr dazu in der{" "}
              <Link href="/datenschutz/website" className="underline underline-offset-4">
                Datenschutzerklärung
              </Link>
              .
            </p>
          </div>
        </form>
      )}
    </section>
  );
}
