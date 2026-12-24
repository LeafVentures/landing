import { Fragment, type ReactNode } from "react";

type FooterLink = { href: string; label: string; hrefLang?: string };

const FOOTER: Record<"de" | "en", FooterLink[]> = {
  de: [
    { href: "/", label: "Zurück zur Startseite" },
    { href: "/impressum", label: "Impressum" },
    { href: "/datenschutz", label: "Datenschutz" },
    { href: "/nutzungsbedingungen", label: "Nutzungsbedingungen" },
    { href: "mailto:team@klimakarma.app", label: "Kontakt" },
  ],
  en: [
    { href: "/", label: "Back to home" },
    { href: "/impressum", label: "Legal notice (German)", hrefLang: "de" },
    { href: "/en/privacy", label: "Privacy" },
    { href: "/en/terms", label: "Terms of Use" },
    { href: "mailto:team@klimakarma.app", label: "Contact" },
  ],
};

/** Rahmen für Textseiten (Bestätigung, Impressum, Datenschutz, Newsletter, Store-Pflichtseiten). */
export function LegalLayout({
  title,
  children,
  locale = "de",
}: {
  title: string;
  children: ReactNode;
  locale?: "de" | "en";
}) {
  const links = FOOTER[locale];
  return (
    <div lang={locale} className="flex min-h-screen flex-col bg-bg text-fg">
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
            {links.map((l, i) => (
              <Fragment key={l.href}>
                {i > 0 ? " · " : null}
                <a href={l.href} hrefLang={l.hrefLang} className="hover:text-fg">
                  {l.label}
                </a>
              </Fragment>
            ))}
          </p>
        </div>
      </main>
    </div>
  );
}
