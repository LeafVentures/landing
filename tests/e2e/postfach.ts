import { expect, type APIRequestContext } from "@playwright/test";

type Treffer = { messages: { ID: string }[] };
type Adresse = { Name: string; Address: string };
type Nachricht = { Subject: string; Text: string; From: Adresse; To: Adresse[]; ReplyTo: Adresse[] };

/** Wartet auf die Mail an `an` im Test-Postfach (Mailpit) und liefert sie. */
export function mailAn(request: APIRequestContext, an: string): Promise<Nachricht> {
  return sucheMail(request, `to:"${an}"`);
}

/** Wie `mailAn`, für Mails an das Team: dort ist nur der Betreff eindeutig. */
export function mailMitBetreff(request: APIRequestContext, betreff: string): Promise<Nachricht> {
  return sucheMail(request, `subject:"${betreff}"`);
}

/** Zahl der Mails an `an`, ohne zu warten. */
export async function anzahlMailsAn(request: APIRequestContext, an: string): Promise<number> {
  const antwort = await request.get(`${process.env.POSTFACH_URL}/api/v1/search`, { params: { query: `to:"${an}"` } });
  return ((await antwort.json()) as Treffer).messages.length;
}

async function sucheMail(request: APIRequestContext, query: string): Promise<Nachricht> {
  const postfach = process.env.POSTFACH_URL;
  let id: string | undefined;
  await expect(async () => {
    const antwort = await request.get(`${postfach}/api/v1/search`, { params: { query } });
    id = ((await antwort.json()) as Treffer).messages[0]?.ID;
    expect(id, `Mail mit ${query}`).toBeDefined();
  }).toPass({ timeout: 10_000 });
  return (await request.get(`${postfach}/api/v1/message/${id}`)).json();
}
