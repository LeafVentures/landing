// Tests Newsletter-Massenversand (Mailer gemockt, PGLite im Speicher, kein Netz, keine echte DB).
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./ts-ext-loader.mjs", pathToFileURL("./scripts/"));

const test = (await import("node:test")).default;
const assert = (await import("node:assert/strict")).default;
const { readFile, readdir } = await import("node:fs/promises");
const { PGlite } = await import("@electric-sql/pglite");
const send = await import("../src/lib/newsletter-send.ts");

const SECRET = "unit-test-secret-not-real";

async function freshDb() {
  const db = new PGlite();
  const files = (await readdir("migrations")).filter((f) => f.endsWith(".sql")).sort();
  for (const f of files) await db.exec(await readFile("migrations/" + f, "utf8"));
  const sql = async (strings, ...values) => {
    let text = strings[0];
    values.forEach((_, i) => (text += "$" + (i + 1) + strings[i + 1]));
    return (await db.query(text, values)).rows;
  };
  sql.query = async (text, params) => (await db.query(text, params)).rows;
  return { db, sql };
}

async function seed(sql) {
  const rows = [
    ["a", "anna@example.org", "confirmed", "de", "tokA_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],
    ["b", "ben@example.org", "confirmed", "en", "tokB_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"],
    ["c", "cara@example.org", "pending", "de", "tokC_ccccccccccccccccccccccccccccccccccc"],
    ["d", "dan@example.org", "unsubscribed", "en", "tokD_ddddddddddddddddddddddddddddddddddd"],
    ["e", "eva@example.org", "confirmed", "de", "tokE_eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"],
  ];
  for (const [id, email, status, locale, tok] of rows) {
    await sql`insert into newsletter_subscribers (id, email, status, consent_text_version, consent_text, unsub_token, locale)
      values (${id}, ${email}, ${status}, 'v1', 'x', ${tok}, ${locale})`;
  }
}

function fakeMailer(failFor = new Set()) {
  const sent = [];
  return {
    sent,
    name: "fake",
    delivers: true,
    async sendConfirmationMail() { return { delivered: true }; },
    async sendMail(msg) {
      sent.push(msg);
      return { delivered: !failFor.has(msg.to) };
    },
  };
}

const payload = (extra = {}) => ({
  editionKey: "2026-w52",
  de: { subject: "DE Betreff", html: '<p>Hallo</p><a href="{{UNSUBSCRIBE_URL}}">Abmelden</a><a href="https://klimakarma.app/newsletter/abmelden?t=UNSUB_TOKEN&lang=de">x</a>', text: "Abmelden: {{UNSUBSCRIBE_URL}}" },
  en: { subject: "EN subject", html: '<p>Hi</p><a href="https://klimakarma.app/newsletter/abmelden?t=UNSUB_TOKEN&lang=en">u</a>' },
  ...extra,
});

function req(body, auth = "Bearer " + SECRET, method = "POST") {
  const headers = { "content-type": "application/json" };
  if (auth !== null) headers.authorization = auth;
  return new Request("https://klimakarma.app/api/newsletter/send", {
    method,
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

async function setup(opts = {}) {
  const { sql } = await freshDb();
  await seed(sql);
  const mailer = opts.mailer ?? fakeMailer();
  const sleeps = [];
  const env = { NEWSLETTER_SEND_SECRET: SECRET, RESEND_API_KEY: "re_dummy_dummy", SITE_URL: "https://klimakarma.app", ...(opts.env ?? {}) };
  const deps = { getSql: async () => sql, getMailer: () => mailer, env, sleep: async (ms) => { sleeps.push(ms); } };
  return { sql, mailer, sleeps, deps };
}

test("503 wenn NEWSLETTER_SEND_SECRET fehlt (fail closed)", async () => {
  const { deps, mailer } = await setup({ env: { NEWSLETTER_SEND_SECRET: "" } });
  const res = await send.handleNewsletterSend(req(payload()), deps);
  assert.equal(res.status, 503);
  assert.equal(mailer.sent.length, 0);
});

test("401 bei fehlendem oder falschem Bearer-Token", async () => {
  const { deps } = await setup();
  assert.equal((await send.handleNewsletterSend(req(payload(), null), deps)).status, 401);
  assert.equal((await send.handleNewsletterSend(req(payload(), "Bearer wrong"), deps)).status, 401);
  assert.equal((await send.handleNewsletterSend(req(payload(), "Basic " + SECRET), deps)).status, 401);
  assert.equal((await send.handleNewsletterSend(req(payload(), "Bearer " + SECRET + "x"), deps)).status, 401);
  assert.equal(send.newsletterSendAuthorized("Bearer " + SECRET, SECRET), true);
});

test("400 bei ungültigem Payload", async () => {
  const { deps } = await setup();
  for (const body of ["not json", {}, payload({ editionKey: "" }), payload({ de: { subject: "x" } }), payload({ en: { subject: "", html: "x" } }), payload({ dryRun: "yes" })]) {
    const res = await send.handleNewsletterSend(req(body), deps);
    assert.equal(res.status, 400, JSON.stringify(body));
  }
});

test("dryRun zählt nur bestätigte Abonnenten und sendet nichts", async () => {
  const { deps, mailer } = await setup();
  const res = await send.handleNewsletterSend(req(payload({ dryRun: true })), deps);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, dryRun: true, editionKey: "2026-w52", counts: { total: 3, de: 2, en: 1, sent: 0, failed: 0 } });
  assert.equal(mailer.sent.length, 0);
});

test("Versand nur an bestätigte, personalisiert nach Sprache, mit List-Unsubscribe", async () => {
  const { deps, mailer, sleeps } = await setup();
  const res = await send.handleNewsletterSend(req(payload()), deps);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.deepEqual(body, { ok: true, dryRun: false, editionKey: "2026-w52", counts: { total: 3, de: 2, en: 1, sent: 3, failed: 0 }, errors: [] });
  assert.equal(mailer.sent.length, 3);
  const tos = mailer.sent.map((m) => m.to).sort();
  assert.deepEqual(tos, ["anna@example.org", "ben@example.org", "eva@example.org"]);
  const ben = mailer.sent.find((m) => m.to === "ben@example.org");
  assert.equal(ben.subject, "EN subject");
  assert.ok(ben.html.includes("t=tokB_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb&lang=en"));
  assert.ok(!ben.html.includes("UNSUB_TOKEN"));
  assert.equal(ben.headers["List-Unsubscribe"], "<https://klimakarma.app/api/newsletter/unsubscribe?t=tokB_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb>, <mailto:team@klimakarma.app?subject=Unsubscribe%20newsletter>");
  assert.equal(ben.headers["List-Unsubscribe-Post"], "List-Unsubscribe=One-Click");
  assert.ok(ben.text.length > 0);
  const anna = mailer.sent.find((m) => m.to === "anna@example.org");
  assert.equal(anna.subject, "DE Betreff");
  assert.ok(anna.html.includes('href="https://klimakarma.app/newsletter/abmelden?t=tokA_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa&lang=de"'));
  assert.ok(!anna.html.includes("{{UNSUBSCRIBE_URL}}"));
  assert.equal(anna.text, "Abmelden: https://klimakarma.app/newsletter/abmelden?t=tokA_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa&lang=de");
  assert.deepEqual(sleeps, [150, 150]);
});

test("Fehler werden gezählt, ohne E-Mail-Adressen in der Antwort", async () => {
  const { deps } = await setup({ mailer: fakeMailer(new Set(["ben@example.org"])) });
  const res = await send.handleNewsletterSend(req(payload()), deps);
  const txt = await res.text();
  const body = JSON.parse(txt);
  assert.equal(body.ok, false);
  assert.equal(body.counts.sent, 2);
  assert.equal(body.counts.failed, 1);
  assert.deepEqual(body.errors, ["delivery_failed"]);
  assert.ok(!txt.includes("@"));
});

test("503 wenn RESEND_API_KEY beim echten Versand fehlt", async () => {
  const { deps, mailer } = await setup({ env: { RESEND_API_KEY: "" } });
  const res = await send.handleNewsletterSend(req(payload()), deps);
  assert.equal(res.status, 503);
  assert.equal(mailer.sent.length, 0);
  const dry = await send.handleNewsletterSend(req(payload({ dryRun: true })), deps);
  assert.equal(dry.status, 200);
});
