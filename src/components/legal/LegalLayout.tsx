import type { ReactNode } from "react";

/** Rahmen für Textseiten (Bestätigung, Impressum, Datenschutz, Newsletter). */
export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <main className="flex-1 px-5 py-12 md:px-10">
        <div className="mx-auto max-w-2xl">
          <a href="/" className="font-display text-xl tracking-tight text-fg">
            KlimaKarma
          </a>
          <h1 className="mt-8 font-display text-4xl tracking-tight">{title}</h1>
          <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-fg [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-fg [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-fg [&_li]:ml-5 [&_li]:list-disc">
            {children}
          </div>
          <p className="mt-12 text-xs text-subtle">
            <a href="/" className="hover:text-fg">
              Zurück zur Startseite
            </a>
            {" · "}
            <a href="/impressum" className="hover:text-fg">
              Impressum
            </a>
            {" · "}
            <a href="/datenschutz" className="hover:text-fg">
              Datenschutz
            </a>
            {" · "}
            <a href="mailto:team@klimakarma.app" className="hover:text-fg">
              Kontakt
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
