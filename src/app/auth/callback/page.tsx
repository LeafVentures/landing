import type { Metadata } from "next";
import { AnmeldelinkSeite } from "@/features/anmeldelink";

export const metadata: Metadata = {
  title: "Anmeldung in der App öffnen",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function AuthCallback() {
  return <AnmeldelinkSeite />;
}
