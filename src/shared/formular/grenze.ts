const FENSTER_MS = 10 * 60 * 1000;
const HOECHSTENS = 5;

// Nur im Arbeitsspeicher: Adressen von Besuchern werden nicht gespeichert.
const versuche = new Map<string, number[]>();

/** Zählt eine Anfrage dieses Absenders. `false`, wenn er die Grenze im Zeitfenster erreicht hat. */
export function innerhalbDerGrenze(absender: string, jetzt = Date.now()): boolean {
  for (const [schluessel, zeiten] of versuche) {
    if (jetzt - zeiten[zeiten.length - 1] >= FENSTER_MS) versuche.delete(schluessel);
  }
  const zeiten = (versuche.get(absender) ?? []).filter((zeit) => jetzt - zeit < FENSTER_MS);
  if (zeiten.length >= HOECHSTENS) return false;
  versuche.set(absender, [...zeiten, jetzt]);
  return true;
}

/**
 * Hinter Cloudflare steht der Besucher in `CF-Connecting-IP`. Sonst gilt der letzte Eintrag in `X-Forwarded-For`:
 * er stammt vom eigenen Proxy, die davor kann der Absender selbst erfinden.
 */
export function absenderAus(kopfzeilen: Headers): string {
  const adresse =
    kopfzeilen.get("cf-connecting-ip") ?? (kopfzeilen.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unbekannt");
  // Ein IPv6-Anschluss hat ein ganzes /64-Netz; ohne Kürzen wäre jede Anfrage ein neuer Absender.
  return adresse.includes(":") && !adresse.includes(".") ? adresse.split(":").slice(0, 4).join(":") : adresse;
}
