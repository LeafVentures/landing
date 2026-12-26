/** Die eine Stelle für Name, Logo, Domain und Kontaktadresse. Eine Umbenennung ändert nur diese Datei und das Logo. */
export const marke = {
  name: "KlimaKarma",
  domain: "klimakarma.app",
  kontakt: "team@klimakarma.app",
  /** Datei unter `public/`; dient auch als Favicon. */
  logo: { src: "/marke/logo.svg", breite: 139, hoehe: 132 },
  /** Öffnet die App mit einem Link aus einer Auth-Mail. Das Schema ist in der App fest eingetragen. */
  appAnmeldelink: "klimakarma://auth-callback",
};

/** Basis für absolute Links, ohne `/` am Ende. Nie aus der Anfrage ableiten: deren Kopfzeilen kann der Absender erfinden. */
export const seitenAdresse = (): string => (process.env.SITE_URL || `https://${marke.domain}`).replace(/\/+$/, "");
