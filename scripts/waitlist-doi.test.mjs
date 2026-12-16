// Tests Double-Opt-in + Resend (fetch gemockt, PGLite, kein Netz, keine echte DB).
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./ts-ext-loader.mjs", pathToFileURL("./scripts/"));

const test = (await import("node:test")).default;
const assert = (await import("node:assert/strict")).default;
const { readFile } = await import("node:fs/promises");
const { PGlite } = await import("@electric-sql/pglite");
const { confirm, hashToken, signup, MAX_SENDS_PER_DAY } = await import("../src/lib/waitlist-core.ts");
const { getMailer, resendMailer, RESEND_ENDPOINT } = await import("../src/lib/mail.ts");

function wrap(pg) {
  const sql = async (strings, ...values) => {
    let text = strings[0];
    for (let i = 0; i < values.length; i++) text += `$${i + 1}${strings[i + 1]}`;
    return (await pg.query(text, values)).rows;
  };
  sql.query = async (text, params = []) => (await pg.query(text, params)).rows;
  return sql;
}

async function freshDb({ legacy = 0 } = {}) {
  const pg = new PGlite();
  for (const f of ["0001_auth.sql", "0002_waitlist.sql"]) {
    await pg.exec(await readFile(new URL(`../migrations/${f}`, import.meta.url), "utf8"));
  }
  for (let i = 0; i < legacy; i++) {
    await pg.query("insert into waitlist (id, email) values ($1, $2)", [`old${i}`, `alt${i}@example.org`]);
  }
  for (const f of ["0003_waitlist_doi.sql", "0004_waitlist_doi_resend.sql"]) {
    const sqlText = await readFile(new URL(`../migrations/${f}`, import.meta.url), "utf8");
    await pg.exec(sqlText);
    await pg.exec(sqlText); // zweites Anwenden muss klappen
  }
  return { pg, sql: wrap(pg) };
}

/** fetch-Mock: zeichnet Resend-Aufrufe auf. */
function mockFetch(handler = () => ({ status: 200 })) {
  const calls = [];
  const fn = async (url, init) => {
    const body = JSON.parse(init.body);
    calls.push({ url, init, body });
    const r = handler(body, calls.length) ?? { status: 200 };
    if (r.throw) throw new Error("network");
    return new Response(JSON.stringify({ id: "msg_" + calls.length }), { status: r.status });
  };
  fn.calls = calls;
  return fn;
}

const ENV = { RESEND_API_KEY: "re_test_dummy", SITE_URL: "https://klimakarma.app" };
const confirms = (f) => f.calls.filter((c) => c.body.subject !== "Neue Waitlist-Anmeldung");
const notifies = (f) => f.calls.filter((c) => c.body.subject === "Neue Waitlist-Anmeldung");
const tokenOf = (call) => /bestaetigen\?t=([A-Za-z0-9_-]{43})/.exec(call.body.text)[1];
const rows = async (pg) => (await pg.query("select * from waitlist order by email")).rows;
const SITE = "https://klimakarma.app";

test("ohne RESEND_API_KEY: sicher scheitern, nichts gespeichert, kein fetch", async () => {
  const { pg, sql } = await freshDb();
  const f = mockFetch();
  const mailer = getMailer({}, f);
  assert.equal(mailer.delivers, false);
  assert.equal(await signup({ sql, mailer, siteUrl: SITE }, "a@example.org"), "mail_unavailable");
  assert.equal((await rows(pg)).length, 0);
  assert.equal(f.calls.length, 0);
});

test("Anmeldung: pending, Token nur als Hash, Resend-Aufruf korrekt", async () => {
  const { pg, sql } = await freshDb();
  const f = mockFetch();
  const mailer = getMailer(ENV, f);
  assert.equal(mailer.name, "resend");
  assert.equal(await signup({ sql, mailer, siteUrl: SITE }, " Max@Example.ORG "), "pending");
  assert.equal(f.calls.length, 1);
  const c = f.calls[0];
  assert.equal(c.url, RESEND_ENDPOINT);
  assert.equal(c.init.method, "POST");
  assert.equal(c.init.headers.Authorization, "Bearer re_test_dummy");
  assert.equal(c.body.from, "KlimaKarma <team@klimakarma.app>");
  assert.deepEqual(c.body.to, ["max@example.org"]);
  assert.match(c.body.subject, /bestätige/);
  assert.doesNotMatch(c.body.text, /\d+ ?(Leaves|kg|Tonnen|CO2|CO₂)/i);
  const r = (await rows(pg))[0];
  assert.equal(r.doi_status, "pending");
  assert.equal(r.confirm_token_hash, hashToken(tokenOf(c)));
  assert.equal(r.send_count, 1);
  const hours = (new Date(r.confirm_expires_at) - new Date(r.confirm_sent_at)) / 3600_000;
  assert.equal(Math.round(hours), 48);
});

test("Duplikat unbestätigt: kein neuer Eintrag, Resend nach 10 min, Limit pro Tag", async () => {
  const { pg, sql } = await freshDb();
  const f = mockFetch();
  const mailer = getMailer(ENV, f);
  const t0 = new Date("2026-12-16T10:00:00Z");
  const at = (min) => () => new Date(t0.getTime() + min * 60_000);
  assert.equal(await signup({ sql, mailer, siteUrl: SITE, now: at(0) }, "dup@example.org"), "pending");
  // innerhalb 10 min: keine neue Mail, gleiche Antwort
  assert.equal(await signup({ sql, mailer, siteUrl: SITE, now: at(5) }, "DUP@example.org"), "pending");
  assert.equal(confirms(f).length, 1);
  // nach 10 min: erneut senden, alter Token ungültig
  assert.equal(await signup({ sql, mailer, siteUrl: SITE, now: at(11) }, "dup@example.org"), "pending");
  assert.equal(confirms(f).length, 2);
  assert.equal((await rows(pg)).length, 1);
  const first = tokenOf(confirms(f)[0]);
  assert.equal(await confirm(sql, first, mailer), "invalid");
  // Tageslimit
  for (let i = 2; i < MAX_SENDS_PER_DAY; i++) {
    await signup({ sql, mailer, siteUrl: SITE, now: at(11 * i) }, "dup@example.org");
  }
  assert.equal(confirms(f).length, MAX_SENDS_PER_DAY);
  assert.equal(await signup({ sql, mailer, siteUrl: SITE, now: at(11 * MAX_SENDS_PER_DAY) }, "dup@example.org"), "pending");
  assert.equal(confirms(f).length, MAX_SENDS_PER_DAY);
  // nach 24 h wieder erlaubt
  await signup({ sql, mailer, siteUrl: SITE, now: at(24 * 60 + 1) }, "dup@example.org");
  assert.equal(confirms(f).length, MAX_SENDS_PER_DAY + 1);
  assert.equal((await rows(pg)).length, 1);
});

test("Duplikat bestätigt: nichts senden, gleiche Antwort", async () => {
  const { pg, sql } = await freshDb();
  const f = mockFetch();
  const mailer = getMailer(ENV, f);
  await signup({ sql, mailer, siteUrl: SITE }, "done@example.org");
  assert.equal(await confirm(sql, tokenOf(confirms(f)[0]), mailer), "confirmed");
  const before = f.calls.length;
  assert.equal(await signup({ sql, mailer, siteUrl: SITE }, "done@example.org"), "pending");
  assert.equal(f.calls.length, before);
  assert.equal((await rows(pg)).length, 1);
  assert.equal((await rows(pg))[0].doi_status, "confirmed");
});

test("abgelaufener Token wird abgelehnt", async () => {
  const { pg, sql } = await freshDb();
  const f = mockFetch();
  const mailer = getMailer(ENV, f);
  await signup({ sql, mailer, siteUrl: SITE }, "exp@example.org");
  await pg.query("update waitlist set confirm_expires_at = now() - interval '1 minute'");
  assert.equal(await confirm(sql, tokenOf(confirms(f)[0]), mailer), "invalid");
  assert.equal((await rows(pg))[0].doi_status, "pending");
  assert.equal(notifies(f).length, 0);
});

test("Bestätigen + Info-Mail an das Team", async () => {
  const { pg, sql } = await freshDb();
  const f = mockFetch();
  const mailer = getMailer(ENV, f);
  await signup({ sql, mailer, siteUrl: SITE }, "ok@example.org");
  const tok = tokenOf(confirms(f)[0]);
  assert.equal(await confirm(sql, "x".repeat(43), mailer), "invalid");
  assert.equal(await confirm(sql, tok, mailer), "confirmed");
  const n = notifies(f);
  assert.equal(n.length, 1);
  assert.deepEqual(n[0].body.to, ["team.klimakarma@gmail.com"]);
  assert.equal(n[0].body.from, "KlimaKarma <team@klimakarma.app>");
  assert.match(n[0].body.text, /ok@example\.org/);
  assert.match(n[0].body.text, /Europe\/Berlin/);
  const r = (await rows(pg))[0];
  assert.equal(r.doi_status, "confirmed");
  assert.ok(r.confirmed_at && r.notify_sent_at);
  // zweiter Klick: bereits bestätigt, keine zweite Info-Mail
  assert.equal(await confirm(sql, tok, mailer), "already");
  assert.equal(notifies(f).length, 1);
});

test("WAITLIST_NOTIFY_TO überschreibt den Empfänger", async () => {
  const { sql } = await freshDb();
  const f = mockFetch();
  const mailer = getMailer({ ...ENV, WAITLIST_NOTIFY_TO: "andere@example.org" }, f);
  await signup({ sql, mailer, siteUrl: SITE }, "n@example.org");
  await confirm(sql, tokenOf(confirms(f)[0]), mailer);
  assert.deepEqual(notifies(f)[0].body.to, ["andere@example.org"]);
});

test("Fehler der Info-Mail bricht die Bestätigung nicht", async () => {
  for (const mode of ["status", "throw"]) {
    const { pg, sql } = await freshDb();
    const f = mockFetch((body) =>
      body.subject === "Neue Waitlist-Anmeldung" ? (mode === "throw" ? { throw: true } : { status: 500 }) : { status: 200 },
    );
    const mailer = resendMailer(ENV, f);
    await signup({ sql, mailer, siteUrl: SITE }, `fail-${mode}@example.org`);
    assert.equal(await confirm(sql, tokenOf(confirms(f)[0]), mailer), "confirmed");
    const r = (await rows(pg))[0];
    assert.equal(r.doi_status, "confirmed");
    assert.equal(r.notify_sent_at, null);
  }
});

test("Resend lehnt Bestätigungs-Mail ab: neuer Eintrag wird entfernt", async () => {
  const { pg, sql } = await freshDb();
  const f = mockFetch(() => ({ status: 403 }));
  const mailer = getMailer(ENV, f);
  assert.equal(await signup({ sql, mailer, siteUrl: SITE }, "rej@example.org"), "error");
  assert.equal((await rows(pg)).length, 0);
});

test("Alt-Einträge: als legacy markiert, keine automatische Mail; bei eigener Eintragung DOI", async () => {
  const { pg, sql } = await freshDb({ legacy: 2 });
  let rs = await rows(pg);
  assert.deepEqual(rs.map((r) => r.doi_status), ["legacy", "legacy"]);
  const f = mockFetch();
  const mailer = getMailer(ENV, f);
  assert.equal(f.calls.length, 0);
  assert.equal(await signup({ sql, mailer, siteUrl: SITE }, "alt0@example.org"), "pending");
  assert.equal(confirms(f).length, 1);
  rs = await rows(pg);
  assert.equal(rs.length, 2);
  assert.equal(rs.find((r) => r.email === "alt0@example.org").doi_status, "pending");
  assert.equal(await confirm(sql, tokenOf(confirms(f)[0]), mailer), "confirmed");
});
