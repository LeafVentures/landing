import { createHash, randomBytes } from "node:crypto";

export const LINK_GILT_STUNDEN = 48;

export const neuesToken = (): string => randomBytes(32).toString("base64url");

/** Gespeichert wird nur der Hash: Wer die Datenbank liest, kann niemanden bestätigen. */
export const hashVon = (token: string): string => createHash("sha256").update(token, "utf8").digest("hex");
