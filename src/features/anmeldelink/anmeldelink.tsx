"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { knopf, Meldeseite } from "@/shared/gestaltung";
import { marke } from "@/shared/marke";
import { appLink, linkart, type Linkart, type Linkteile } from "./auswertung";

declare global {
  interface Window {
    /** Setzt das Inline-Skript in `index.tsx`. Lebt nur im Arbeitsspeicher dieses Tabs. */
    anmeldelink?: Linkteile;
  }
}

const app = `${marke.name}-App`;

const texte: Record<Linkart, string> = {
  invite: `Dieser Einladungslink gehört zur ${app}. Öffne ihn auf deinem Handy mit installierter ${app}.`,
  recovery: `Dieser Link zum Zurücksetzen deines Passworts gehört zur ${app}. Öffne ihn auf deinem Handy mit installierter ${app}.`,
  signin: `Dieser Anmeldelink gehört zur ${app}. Öffne ihn auf deinem Handy mit installierter ${app}.`,
  error: `Der Link ist ungültig, abgelaufen oder wurde bereits verwendet. Fordere in der ${app} bitte einen neuen Link an.`,
  none: `Diese Seite gehört zu Anmelde-, Einladungs- und Passwort-Links der ${app}.`,
};

const leer: Linkteile = { search: "", hash: "" };
const aendertSichNie = () => () => {};

const kontakt = (
  <a href={`mailto:${marke.kontakt}`} className="text-gruen underline underline-offset-4">
    {marke.kontakt}
  </a>
);

export function Anmeldelink() {
  // Der Server kennt den Link nicht: Bis zur Auswertung im Browser steht „Einen Moment …“ da.
  const teile = useSyncExternalStore(aendertSichNie, () => window.anmeldelink ?? leer, () => null);
  const art = teile && linkart(teile);

  return (
    <Meldeseite titel={`Bitte in der ${app} öffnen`} text={<span role="status">{art ? texte[art] : "Einen Moment …"}</span>}>
      {teile && art !== "error" && art !== "none" && (
        <a href={appLink(teile)} rel="noreferrer" className={knopf}>
          In der {app} öffnen
        </a>
      )}
      <p className="mt-8 max-w-prose first:mt-0">
        Falls sich die App nicht öffnet: Installiere die {app} auf deinem Handy und fordere dort einen neuen Link an. Bei
        Fragen erreichst du uns unter {kontakt} oder auf der{" "}
        <Link href="/support" className="text-gruen underline underline-offset-4">
          Support-Seite
        </Link>
        .
      </p>
      <p lang="en" className="mt-6 max-w-prose text-sm text-text-leise">
        English: This link belongs to the {marke.name} app. Please open it on your phone with the {marke.name} app installed.
        If the link has expired, request a new one in the app. Contact: {kontakt}
      </p>
    </Meldeseite>
  );
}
