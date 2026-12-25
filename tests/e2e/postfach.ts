import { expect, type APIRequestContext } from "@playwright/test";

type Treffer = { messages: { ID: string }[] };
type Nachricht = { Subject: string; Text: string; From: { Name: string; Address: string } };

/** Wartet auf die Mail an `an` im Test-Postfach (Mailpit) und liefert sie. */
export async function mailAn(request: APIRequestContext, an: string): Promise<Nachricht> {
  const postfach = process.env.POSTFACH_URL;
  let id: string | undefined;
  await expect(async () => {
    const antwort = await request.get(`${postfach}/api/v1/search`, { params: { query: `to:"${an}"` } });
    id = ((await antwort.json()) as Treffer).messages[0]?.ID;
    expect(id, `Mail an ${an}`).toBeDefined();
  }).toPass({ timeout: 10_000 });
  return (await request.get(`${postfach}/api/v1/message/${id}`)).json();
}
