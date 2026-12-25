import { hashVon } from "@/shared/double-opt-in";
import { frageWiki } from "@/shared/wiki";

/** Meldet den Newsletter zu diesem Abmeldelink ab. Wirft, wenn das Wiki ausfällt. */
export async function loeseAbmeldelinkEin(token: string): Promise<"abgemeldet" | "ungueltig"> {
  return (await frageWiki<{ stand: "abgemeldet" | "ungueltig" }>("newsletter/abmelden", { linkHash: hashVon(token) })).stand;
}
