import { marke } from "@/shared/marke";

/** Steht am Formular und wird je Eintrag gespeichert. Ändert sich der Wortlaut, bekommt er eine neue Version. */
export const einwilligung = {
  version: "2026-12-25-entwurf-1",
  text:
    `Mit dem Eintragen willigst du ein, dass wir dir per E-Mail Bescheid geben, sobald ${marke.name} startet. ` +
    "Gibst du deine Postleitzahl an, nutzen wir sie, um zu sehen, wo Interesse besteht, und dich passend zu deiner Gegend zu informieren. " +
    "Du bekommst zuerst eine E-Mail mit einem Link. Erst wenn du dort bestätigst, stehst du auf der Warteliste. " +
    `Du kannst dich jederzeit abmelden, eine E-Mail an ${marke.kontakt} genügt.`,
};
