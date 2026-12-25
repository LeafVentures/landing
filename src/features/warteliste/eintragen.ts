import { datenbank } from "@/shared/datenbank";
import { Prisma, type Wartelisteneintrag } from "@/shared/datenbank/generated/client";
import { sendeMail } from "@/shared/mail";
import { marke, seitenAdresse } from "@/shared/marke";
import { einwilligung } from "./einwilligung";
import { hashVon, LINK_GILT_STUNDEN, neuesToken } from "./link";

const MINUTE = 60_000;
const STUNDE = 60 * MINUTE;
const MAIL_ABSTAND = 10 * MINUTE;
const MAIL_FENSTER = 24 * STUNDE;
const MAILS_JE_FENSTER = 5;

/**
 * Trägt die Adresse ein und verschickt den Bestätigungslink. Kehrt für neue, wartende und bestätigte Adressen
 * gleich zurück, damit niemand erfährt, wer auf der Warteliste steht. Wirft, wenn Speichern oder Versand scheitert;
 * dann ist der Stand wie zuvor.
 */
export async function trageEin(email: string, plz: string | null): Promise<void> {
  const tabelle = datenbank().wartelisteneintrag;
  const jetzt = new Date();
  const token = neuesToken();
  const anmeldung = {
    einwilligungAm: jetzt,
    einwilligungVersion: einwilligung.version,
    einwilligungText: einwilligung.text,
    linkHash: hashVon(token),
    linkLaeuftAb: new Date(jetzt.getTime() + LINK_GILT_STUNDEN * STUNDE),
  };

  const vorher = await tabelle.findUnique({ where: { email } });
  const mailZaehler = zaehleMail(vorher, jetzt);
  if (!mailZaehler) return;

  // Wer bestätigt ist, bleibt unverändert: Die Anmeldung kann auch von jemand anderem kommen.
  const bestaetigt = vorher?.status === "bestaetigt";
  if (!vorher) {
    try {
      await tabelle.create({ data: { email, plz, ...anmeldung, ...mailZaehler } });
    } catch (fehler) {
      // Dieselbe Adresse kam gleichzeitig ein zweites Mal; die andere Anmeldung verschickt die Mail.
      if (fehler instanceof Prisma.PrismaClientKnownRequestError && fehler.code === "P2002") return;
      throw fehler;
    }
  } else {
    const { count } = await tabelle.updateMany({
      where: { id: vorher.id, status: vorher.status, letzteMailAm: vorher.letzteMailAm },
      data: bestaetigt ? mailZaehler : { ...anmeldung, ...mailZaehler, plz: plz ?? vorher.plz },
    });
    if (count === 0) return;
  }

  try {
    await sendeMail(bestaetigt ? schonDabei(email) : bitteBestaetigen(email, token));
  } catch (fehler) {
    const eigenerStand = { email, letzteMailAm: jetzt };
    if (vorher) await tabelle.updateMany({ where: eigenerStand, data: vorher });
    else await tabelle.deleteMany({ where: eigenerStand });
    throw fehler;
  }
}

/** Neuer Zählerstand, oder `null`, wenn diese Adresse gerade keine weitere Mail bekommt. */
function zaehleMail(vorher: Wartelisteneintrag | null, jetzt: Date) {
  const her = (zeit: Date | null | undefined) => (zeit ? jetzt.getTime() - zeit.getTime() : Infinity);
  if (her(vorher?.letzteMailAm) < MAIL_ABSTAND) return null;
  if (!vorher || her(vorher.mailFensterAb) >= MAIL_FENSTER) return { letzteMailAm: jetzt, mailFensterAb: jetzt, mailsImFenster: 1 };
  if (vorher.mailsImFenster >= MAILS_JE_FENSTER) return null;
  return { letzteMailAm: jetzt, mailsImFenster: vorher.mailsImFenster + 1 };
}

const fuss = () => ["", "--", marke.name, `Datenschutz: ${seitenAdresse()}/datenschutz/website`, `Impressum: ${seitenAdresse()}/impressum`];

const bitteBestaetigen = (an: string, token: string) => ({
  an,
  betreff: `Bitte bestätige deine Anmeldung zur Warteliste von ${marke.name}`,
  text: [
    "Hallo,",
    "",
    `jemand, hoffentlich du, hat diese E-Mail-Adresse auf der Warteliste von ${marke.name} eingetragen.`,
    "",
    "Öffne diesen Link und bestätige dort deine Anmeldung:",
    `${seitenAdresse()}/bestaetigen?t=${token}`,
    "",
    `Der Link gilt ${LINK_GILT_STUNDEN} Stunden. Danach schreiben wir dir erst wieder, wenn ${marke.name} startet.`,
    "",
    "Warst du das nicht? Dann ignorier diese E-Mail. Ohne Bestätigung stehst du nicht auf der Warteliste.",
    ...fuss(),
  ].join("\n"),
});

const schonDabei = (an: string) => ({
  an,
  betreff: `Du stehst schon auf der Warteliste von ${marke.name}`,
  text: [
    "Hallo,",
    "",
    `jemand, hoffentlich du, hat diese E-Mail-Adresse noch einmal eingetragen. Du stehst schon auf der Warteliste von ${marke.name} und musst nichts weiter tun.`,
    "",
    `Möchtest du nicht mehr dabei sein? Schreib uns an ${marke.kontakt}.`,
    ...fuss(),
  ].join("\n"),
});
