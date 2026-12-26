import { marke } from "@/shared/marke";

/** Query und Fragment der Adresse, wie `window.location` sie liefert. */
export type Linkteile = { search: string; hash: string };

export type Linkart = "invite" | "recovery" | "signin" | "error" | "none";

const tokens = ["token_hash", "token", "code", "access_token", "refresh_token", "provider_token", "provider_refresh_token"];
const bekannt = new Set([...tokens, "type", "token_type", "expires_in", "expires_at"]);

/** Nur die Art des Links, nie Inhalte. Bei doppelten Angaben gilt die Query vor dem Fragment. */
export function linkart({ search, hash }: Linkteile): Linkart {
  const query = new URLSearchParams(search);
  const fragment = new URLSearchParams(hash.slice(1));
  const hat = (name: string) => query.has(name) || fragment.has(name);

  if (["error", "error_code", "error_description"].some(hat)) return "error";
  const type = (query.get("type") ?? fragment.get("type") ?? "").toLowerCase();
  if (!type && !tokens.some(hat)) return "none";
  return type === "invite" || type === "recovery" ? type : "signin";
}

/** Link ins Schema der App. Query und Fragment bleiben getrennt, die App liest beide verschieden; Unbekanntes fällt weg. */
export function appLink({ search, hash }: Linkteile): string {
  const nurBekannte = (teil: string) =>
    new URLSearchParams([...new URLSearchParams(teil)].filter(([name]) => bekannt.has(name))).toString();
  const query = nurBekannte(search);
  const fragment = nurBekannte(hash.slice(1));
  return `${marke.appAnmeldelink}${query && `?${query}`}${fragment && `#${fragment}`}`;
}
