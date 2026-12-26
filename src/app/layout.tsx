import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NewsletterFormular } from "@/features/newsletter";
import { Fuss, Kopf } from "@/shared/gestaltung";
import { marke, seitenAdresse } from "@/shared/marke";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(seitenAdresse()),
  title: { default: marke.name, template: `%s – ${marke.name}` },
  icons: { icon: marke.logo.src },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body className="flex min-h-dvh flex-col">
        <a href="#inhalt" className="sr-only focus:not-sr-only focus:absolute focus:m-3 focus:bg-flaeche focus:px-4 focus:py-2">
          Zum Inhalt springen
        </a>
        <Kopf />
        <main id="inhalt" className="flex-1">
          {children}
        </main>
        <Fuss>
          <NewsletterFormular />
        </Fuss>
      </body>
    </html>
  );
}
