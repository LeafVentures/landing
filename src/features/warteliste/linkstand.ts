export type Linkstand = "offen" | "bestaetigt" | "ungueltig" | "gestoert";
export const linkstand = async (token: string): Promise<Linkstand> => (token ? "gestoert" : "ungueltig");
