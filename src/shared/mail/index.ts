import { createTransport } from "nodemailer";
import { marke } from "@/shared/marke";

export type Mail = { an: string; betreff: string; text: string };

/** Verschickt über den Server aus `SMTP_URL`. Lokal und im Test ist das ein Postfach, das nichts nach außen gibt. */
export async function sendeMail({ an, betreff, text }: Mail): Promise<void> {
  const url = process.env.SMTP_URL;
  if (!url) throw new Error("SMTP_URL fehlt (siehe .env.example)");
  await createTransport(url).sendMail({
    from: { name: marke.name, address: marke.kontakt },
    to: an,
    subject: betreff,
    text,
  });
}
