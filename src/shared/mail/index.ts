import { createTransport } from "nodemailer";
import { marke } from "@/shared/marke";

export type Mail = { an: string; betreff: string; text: string; antwortAn?: string };

/** Verschickt über den Server aus `SMTP_URL`. Lokal und im Test ist das ein Postfach, das nichts nach außen gibt. */
export async function sendeMail({ an, betreff, text, antwortAn }: Mail): Promise<void> {
  const url = process.env.SMTP_URL;
  if (!url) throw new Error("SMTP_URL fehlt (siehe .env.example)");
  // Besucher warten auf den Versand; die Vorgabe von nodemailer wären bis zu zehn Minuten.
  await createTransport({ url, connectionTimeout: 5_000, greetingTimeout: 5_000, socketTimeout: 10_000 }).sendMail({
    from: { name: marke.name, address: marke.kontakt },
    to: an,
    replyTo: antwortAn,
    subject: betreff,
    text,
  });
}
