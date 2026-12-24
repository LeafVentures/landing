/**
 * Hilfsfunktionen für die Fallback-Seite /auth/callback.
 *
 * Auth-Mails der App können auf https://klimakarma.app/auth/callback zeigen
 * (?token_hash=…&type=… oder #access_token=…&refresh_token=…). Ist die App nicht
 * installiert bzw. nicht verknüpft, landet der Link im Browser. Diese Seite zeigt
 * Parameter NIE an, speichert sie nicht und sendet sie nirgendwohin.
 */

export type CallbackKind = "invite" | "recovery" | "signin" | "error" | "none";

const AUTH_KEYS = [
  "token_hash",
  "token",
  "code",
  "access_token",
  "refresh_token",
  "provider_token",
  "provider_refresh_token",
];

function params(search: string, hash: string): URLSearchParams {
  const q = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const h = new URLSearchParams(hash.startsWith("#") ? hash.slice(1) : hash);
  for (const [k, v] of h) if (!q.has(k)) q.set(k, v);
  return q;
}

/** Nur die Art des Links, nie Inhalte. */
export function classifyCallback(search: string, hash: string): CallbackKind {
  const p = params(search, hash);
  if (p.has("error") || p.has("error_code") || p.has("error_description")) return "error";
  const hasToken = AUTH_KEYS.some((k) => p.has(k));
  const type = (p.get("type") ?? "").toLowerCase();
  if (!hasToken && !type) return "none";
  if (type === "invite") return "invite";
  if (type === "recovery") return "recovery";
  return "signin";
}

/**
 * Baut den Link ins Custom Scheme der App (klimakarma://auth-callback) und übernimmt
 * Query und Fragment unverändert. Nur für einen Klick im Browser gedacht.
 */
export function appSchemeLink(search: string, hash: string): string {
  const q = search && search !== "?" ? (search.startsWith("?") ? search : `?${search}`) : "";
  const h = hash && hash !== "#" ? (hash.startsWith("#") ? hash : `#${hash}`) : "";
  return `klimakarma://auth-callback${q}${h}`;
}
