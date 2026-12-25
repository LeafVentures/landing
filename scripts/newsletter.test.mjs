// Tests Newsletter-DOI (Mailer gemockt, PGLite im Speicher, kein Netz, keine echte DB).
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./ts-ext-loader.mjs", pathToFileURL("./scripts/"));

const test = (await import("node:test")).default;
const assert = (await import("node:assert/strict")).default;
const { readFile, readdir } = await import("node:fs/promises");
const { PGlite } = await import("@electric-sql/pglite");
const core = await import("../src/lib/newsletter-core.ts");
const { signup: wlSignup } = await import("../src/lib/waitlist-core.ts");

async function freshDb() {
  const db = new PGlite();
  const files = (await readdir("migrations")).filter((f) => f.endsWith(".sql")).sort();
  for (const f of files) await db.exec(await readFile("migrations/" + f, "utf8"));
  // Migration ist idempotent: zweites Anwenden darf nicht scheitern.
  await db.exec(await readFile("migrations/0005_newsletter.sql", "utf8"));
  const sql = async (strings, ...values) => {
    let text = strings[0];
    values.forEach((_, i) => (text += "$" + (i + 1) + strings[i + 1]));
    return (await db.query(text, values)).rows;
  };
  sql.query = async (text, params) => (await db.query(text, params)).rows;
  return { db, sql };
}

function fakeMailer() {
  const sent = [];
  return {
    sent,
    name: "fake",
    delivers: true,
    async sendConfirmationMail() { return { delivered: true }; },
    async sendMail(msg) { sent.push(msg); return { delivered: true }; },
  };
}

const deps = (sql, mailer, now) => ({ sql, mailer, siteUrl: "https://klimakarma.app", now: now ? () => now : undefined });
const tokenFrom = (url) => decodeURIComponent(new URL(url).searchParams.get("t"));

test("migration 0005 enthält kein BEGIN/COMMIT", async () => {
  const s = await readFile("migrations/0005_newsletter.sql", "utf8");
  assert.doesNotMatch(s, /^\s*(BEGIN|COMMIT)\b/im);
});

test("Anmeldung -> DOI-Mail mit Abmeldelink + List-Unsubscribe, Bestätigung", async () => {
  const { db, sql } = await freshDb();
  const m = fakeMailer();
  assert.equal(await core.newsletterSignup(deps(sql, m), { email: " A@Example.org " }), "pending");
  assert.equal(m.sent.length, 1);
  const mail = m.sent[0];
  assert.equal(mail.to, "a@example.org");
  assert.match(mail.text, /\/newsletter\/abmelden\?t=/);
  assert.match(mail.headers["List-Unsubscribe"], /\/api\/newsletter\/unsubscribe\?t=/);
  assert.equal(mail.headers["List-Unsubscribe-Post"], "List-Unsubscribe=One-Click");
  const row = (await db.query("select status, confirm_token_hash, unsub_token from newsletter_subscribers")).rows[0];
  assert.equal(row.status, "pending");
  const confirmUrl = mail.text.match(/https:\S*bestaetigen\?t=\S+/)[0];
  const ct = tokenFrom(confirmUrl);
  assert.notEqual(row.confirm_token_hash, ct);
  assert.equal(await core.newsletterConfirm(sql, ct), "confirmed");
  assert.equal(await core.newsletterConfirm(sql, ct), "invalid");
  await db.close();
});

test("Honeypot, ungültige Adresse, Cooldown und 24h-Cap", async () => {
  const { db, sql } = await freshDb();
  const m = fakeMailer();
  const t0 = new Date("2026-12-18T10:00:00Z");
  assert.equal(await core.newsletterSignup(deps(sql, m, t0), { email: "bot@example.org", honeypot: "x" }), "pending");
  assert.equal((await db.query("select count(*)::int c from newsletter_subscribers")).rows[0].c, 0);
  assert.equal(await core.newsletterSignup(deps(sql, m), { email: "nope" }), "invalid");
  await core.newsletterSignup(deps(sql, m, t0), { email: "b@example.org" });
  await core.newsletterSignup(deps(sql, m, new Date(t0.getTime() + 60_000)), { email: "b@example.org" });
  assert.equal(m.sent.length, 1, "Cooldown 10 min");
  for (let i = 1; i <= 6; i++) {
    await core.newsletterSignup(deps(sql, m, new Date(t0.getTime() + i * 11 * 60_000)), { email: "b@example.org" });
  }
  assert.equal(m.sent.length, core.NL_MAX_SENDS_PER_DAY, "24h-Cap");
  // bestätigte Adresse: kein erneuter Versand, gleiche Antwort
  const ct = tokenFrom(m.sent[0].text.match(/https:\S*bestaetigen\?t=\S+/)[0]);
  assert.equal(await core.newsletterConfirm(sql, ct, new Date(t0.getTime() + 3600_000)), "invalid", "alter Token durch Resend ersetzt");
  await db.close();
});

test("Abmelden wirkt nur auf Newsletter, nicht auf Warteliste; IP-Limit", async () => {
  const { db, sql } = await freshDb();
  const m = fakeMailer();
  await wlSignup({ sql, mailer: m, siteUrl: "https://klimakarma.app" }, "c@example.org");
  await core.newsletterSignup(deps(sql, m), { email: "c@example.org" });
  const nlMail = m.sent.find((x) => x.headers);
  const unsub = (await db.query("select unsub_token from newsletter_subscribers")).rows[0].unsub_token;
  assert.ok(nlMail.text.includes(unsub));
  assert.equal(await core.newsletterUnsubscribe(sql, unsub), "unsubscribed");
  assert.equal(await core.newsletterUnsubscribe(sql, unsub), "already");
  assert.equal(await core.newsletterUnsubscribe(sql, "x".repeat(43)), "invalid");
  const wl = (await db.query("select doi_status from waitlist where email = 'c@example.org'")).rows[0];
  assert.equal(wl.doi_status, "pending");
  const h = core.nlIpHash("1.2.3.4", "s");
  assert.notEqual(h, "1.2.3.4");
  const res = [];
  for (let i = 0; i < core.NL_IP_MAX_PER_WINDOW + 1; i++) res.push(await core.nlCheckIpLimit(sql, h));
  assert.equal(res.at(-1), false);
  assert.equal(res[0], true);
  await db.close();
});

const tpl = await import("../src/lib/newsletter-template.ts");

test("DE/EN: Sprache wird gespeichert, Default de, ungültig -> de, bei erneuter unbestätigter Anmeldung aktualisiert", async () => {
  const { db, sql } = await freshDb();
  const m = fakeMailer();
  const t0 = new Date("2026-12-18T10:00:00Z");
  const loc = async (e) => (await db.query("select locale from newsletter_subscribers where email = $1", [e])).rows[0].locale;
  await core.newsletterSignup(deps(sql, m, t0), { email: "d1@example.org" });
  assert.equal(await loc("d1@example.org"), "de");
  await core.newsletterSignup(deps(sql, m, t0), { email: "d2@example.org", locale: "fr" });
  assert.equal(await loc("d2@example.org"), "de");
  await core.newsletterSignup(deps(sql, m, t0), { email: "e1@example.org", locale: "en" });
  assert.equal(await loc("e1@example.org"), "en");
  // erneut, noch im Cooldown: Sprache wird trotzdem aktualisiert, keine neue Mail
  const before = m.sent.length;
  await core.newsletterSignup(deps(sql, m, new Date(t0.getTime() + 60_000)), { email: "e1@example.org", locale: "de" });
  assert.equal(await loc("e1@example.org"), "de");
  assert.equal(m.sent.length, before);
  // bestätigt: Sprache bleibt unverändert
  await core.newsletterSignup(deps(sql, m, new Date(t0.getTime() + 11 * 60_000)), { email: "e1@example.org", locale: "en" });
  const ct = tokenFrom(m.sent.at(-1).text.match(/https:\S*bestaetigen\?t=\S+/)[0]);
  assert.equal(await core.newsletterConfirm(sql, ct, new Date(t0.getTime() + 12 * 60_000)), "confirmed");
  await core.newsletterSignup(deps(sql, m, new Date(t0.getTime() + 60 * 60_000)), { email: "e1@example.org", locale: "de" });
  assert.equal(await loc("e1@example.org"), "en");
  await db.close();
});

test("DOI-Mail zweisprachig, Links mit lang, gespeicherte Sprache per Token abrufbar", async () => {
  const { db, sql } = await freshDb();
  const m = fakeMailer();
  await core.newsletterSignup(deps(sql, m), { email: "en@example.org", locale: "en" });
  await core.newsletterSignup(deps(sql, m), { email: "de@example.org", locale: "de" });
  const [en, de] = m.sent;
  assert.equal(en.subject, "One click: Confirm your KlimaKarma Newsletter");
  assert.match(en.text, /weekly KlimaKarma newsletter/);
  assert.match(en.text, /bestaetigen\?t=[^&\s]+&lang=en/);
  assert.match(en.text, /abmelden\?t=[^&\s]+&lang=en/);
  assert.match(en.html, /lang="en"/);
  assert.equal(de.subject, "Kurz bestätigen: Dein KlimaKarma-Newsletter");
  assert.match(de.text, /wöchentlichen KlimaKarma-Newsletter/);
  assert.match(de.text, /lang=de/);
  const ct = tokenFrom(en.text.match(/https:\S*bestaetigen\?t=\S+/)[0]);
  assert.equal(await core.newsletterLocaleForToken(sql, "confirm", ct), "en");
  const ut = (await db.query("select unsub_token from newsletter_subscribers where email = 'de@example.org'")).rows[0].unsub_token;
  assert.equal(await core.newsletterLocaleForToken(sql, "unsub", ut), "de");
  assert.equal(await core.newsletterLocaleForToken(sql, "unsub", "x".repeat(43)), null);
  const consent = (await db.query("select consent_text from newsletter_subscribers where email = 'en@example.org'")).rows[0].consent_text;
  assert.match(consent, /weekly/);
  await db.close();
});

test("Newsletter-Ausgabe: 16:9-Titelbild optional, URL-Prüfung, Escaping, Abmeldung + Header in DE/EN", async () => {
  const base = { siteUrl: "https://klimakarma.app", unsubToken: "A".repeat(43), subject: "KW 1", title: "Titel <b>", paragraphs: ["Absatz & mehr"] };
  const noImg = tpl.renderNewsletterIssue({ ...base, locale: "de" });
  assert.doesNotMatch(noImg.html, /<img/);
  assert.match(noImg.html, /Titel &lt;b&gt;/);
  assert.match(noImg.html, /Absatz &amp; mehr/);
  assert.match(noImg.html, /abmelden\?t=A+&amp;lang=de/);
  assert.equal(noImg.headers["List-Unsubscribe-Post"], "List-Unsubscribe=One-Click");

  const img = tpl.renderNewsletterIssue({ ...base, locale: "en", heroImage: { url: "https://cdn.example.org/hero.jpg", alt: 'Bild "x" <i>' } });
  assert.match(img.html, /<img src="https:\/\/cdn\.example\.org\/hero\.jpg"/);
  assert.match(img.html, /aspect-ratio:16 \/ 9;object-fit:cover/);
  assert.match(img.html, /width="600"/);
  assert.match(img.html, /alt="Bild &quot;x&quot; &lt;i&gt;"/);
  assert.match(img.html, /lang="en"/);
  assert.match(img.html, /Unsubscribe<\/a>/);
  assert.match(img.text, /abmelden\?t=A+&lang=en/);
  assert.match(img.headers["List-Unsubscribe"], /unsubscribe\?t=/);

  for (const bad of ["http://cdn.example.org/a.jpg", "javascript:alert(1)", 'https://x.org/a".jpg', "https://x.org/a b.jpg", "not a url"]) {
    const r = tpl.renderNewsletterIssue({ ...base, heroImage: { url: bad, alt: "x" } });
    assert.doesNotMatch(r.html, /<img/, bad);
  }
});

test("Bestaetigungs-Mail: absolute https-Links, echte Zeilenumbrueche, vollstaendiges HTML mit Button (DE & EN)", async () => {
  const tok = "A".repeat(43);
  for (const bad of ["", "   ", "/relativ", "klimakarma.app", "http://klimakarma.app", "ftp://x.y", undefined]) {
    const u = core.nlUrls(bad, tok, tok, "de");
    assert.ok(u.confirmUrl.startsWith("https://klimakarma.app/newsletter/bestaetigen?t="), String(bad) + " -> " + u.confirmUrl);
    assert.ok(u.unsubUrl.startsWith("https://klimakarma.app/"));
    assert.ok(u.unsubApiUrl.startsWith("https://klimakarma.app/api/newsletter/unsubscribe"));
  }
  assert.ok(core.nlUrls("https://klimakarma.app/", tok, tok).confirmUrl.startsWith("https://klimakarma.app/newsletter/"));
  assert.ok(core.nlUrls("http://localhost:8080", tok, tok).confirmUrl.startsWith("http://localhost:8080/newsletter/"));

  const { db, sql } = await freshDb();
  const m = fakeMailer();
  await core.newsletterSignup({ sql, mailer: m, siteUrl: "" }, { email: "de2@example.org", locale: "de" });
  await core.newsletterSignup({ sql, mailer: m, siteUrl: "https://klimakarma.app" }, { email: "en2@example.org", locale: "en" });
  assert.equal(m.sent.length, 2);
  for (const mail of m.sent) {
    assert.ok(!mail.text.includes("\\n"), "kein literales \\n im Text");
    assert.ok(mail.text.includes("\n"), "echte Zeilenumbrueche im Text");
    const urls = mail.text.match(/https:\/\/\S+/g) ?? [];
    assert.ok(urls.length >= 3);
    for (const u of urls) assert.ok(u.startsWith("https://klimakarma.app/"), u);
    assert.match(mail.text, /^https:\/\/klimakarma\.app\/newsletter\/bestaetigen\?t=/m);
    assert.match(mail.html, /^<!doctype html>/i);
    assert.match(mail.html, /<html lang="(de|en)"/);
    assert.match(mail.html, /<body[\s>]/);
    assert.match(mail.html, /<\/html>\s*$/);
    assert.ok(mail.html.includes('src="https://klimakarma.app/email/logo.png"'));
    assert.match(mail.html, /<a href="https:\/\/klimakarma\.app\/newsletter\/bestaetigen\?t=[^"]+" target="_blank" rel="noopener noreferrer" style="display:inline-block/);
    assert.match(mail.html, /<a href="https:\/\/klimakarma\.app\/newsletter\/bestaetigen\?t=[^"]+"[^>]*>https:\/\/klimakarma\.app\/newsletter\/bestaetigen/);
    assert.ok(mail.html.includes('href="https://klimakarma.app/datenschutz/website"'));
    assert.ok(mail.html.includes('href="https://klimakarma.app/impressum"'));
    assert.match(mail.html, /href="https:\/\/klimakarma\.app\/newsletter\/abmelden\?t=/);
    assert.ok(!mail.html.includes("\\n"));
  }
  const [de, en] = m.sent;
  assert.match(de.html, /<h1[^>]*>Noch ein Klick – dann bist du dabei<\/h1>/);
  assert.match(en.html, /<h1[^>]*>One click away from KlimaKarma<\/h1>/);
  assert.match(de.html, /lang="de"/);
  assert.match(en.html, /lang="en"/);
  await db.close();
});

test("DOI-Mail im Newsletter-Redesign (DE & EN): Logo, Kontakt team@, keine Telefonnummer, Dark Mode, mobil, Escaping", async () => {
  const tok = "A".repeat(43);
  const logoFile = await readFile("public/email/logo.png");
  assert.ok(logoFile.length > 0, "public/email/logo.png vorhanden");
  for (const locale of ["de", "en"]) {
    const u = core.nlUrls("https://klimakarma.app", tok, "B".repeat(43), locale);
    const mail = core.buildNewsletterConfirmMail(u.confirmUrl, u.unsubUrl, locale);
    const h = mail.html;
    // Redesign-Farben und Struktur
    assert.ok(h.includes("background-color:#E9E4D8"), "Außenhintergrund");
    assert.ok(h.includes('bgcolor="#FBF8F1"'), "Papier");
    assert.ok(h.includes('bgcolor="#1B4332"'), "Waldgrün Kopf/Fuß");
    assert.ok(h.includes("width:600px;max-width:600px"), "600 px Karte");
    assert.match(h, /<img src="https:\/\/klimakarma\.app\/email\/logo\.png" width="30" height="28" alt="KlimaKarma"/);
    assert.match(h, /font-family:Georgia,[^"]*">KlimaKarma<\/td>/);
    // Dark Mode + responsiv
    assert.ok(h.includes('<meta name="color-scheme" content="light dark">'));
    assert.ok(h.includes('<meta name="supported-color-schemes" content="light dark">'));
    assert.ok(h.includes("@media (prefers-color-scheme: dark)"));
    assert.ok(h.includes("[data-ogsc]"));
    assert.ok(h.includes("@media only screen and (max-width:620px)"));
    assert.ok(!/color-scheme" content="light"/.test(h));
    // Bestätigungslink als Button und als Fallback
    const c = u.confirmUrl.replace(/&/g, "&amp;");
    assert.ok(h.includes('<a href="' + c + '" target="_blank" rel="noopener noreferrer" style="display:inline-block'), "Button");
    assert.ok(h.includes(">" + c + "</a>"), "Fallback-Link");
    assert.ok(mail.text.includes(u.confirmUrl));
    // Footer
    assert.ok(h.includes('href="https://klimakarma.app/datenschutz/website"'));
    assert.ok(h.includes('href="https://klimakarma.app/impressum"'));
    assert.ok(h.includes('href="' + u.unsubUrl.replace(/&/g, "&amp;") + '"'));
    assert.ok(h.includes('href="mailto:team@klimakarma.app"'));
    assert.ok(mail.text.includes("team@klimakarma.app"));
    // Keine Telefonnummer, keine alten Farben
    for (const s of [h, mail.text]) {
      assert.doesNotMatch(s, /tel:/i);
      assert.doesNotMatch(s, /\+\d[\d\s/()-]{6,}\d/);
      assert.doesNotMatch(s, /telefon|phone/i);
    }
    assert.ok(!h.includes("#0a7f45") && !h.includes("#080b0a"), "alte Farben entfernt");
    // Alle href/src absolut https (außer mailto)
    for (const m of h.matchAll(/(?:href|src)="([^"]*)"/g)) {
      assert.ok(m[1].startsWith("https://") || m[1].startsWith("mailto:team@klimakarma.app"), m[1]);
    }
    if (locale === "de") {
      assert.match(h, /Ohne Bestätigung wirst du nicht angemeldet/);
      assert.match(mail.text, /Ohne Bestätigung wirst du nicht angemeldet/);
    } else {
      assert.match(h, /Without confirmation, you won't be subscribed/);
      assert.match(mail.text, /Without confirmation, you won't be subscribed/);
    }
  }
  // Escaping: Sonderzeichen in URLs werden im HTML escaped
  const evil = core.buildNewsletterConfirmMail('https://klimakarma.app/newsletter/bestaetigen?t=x"onmouseover="alert(1)&a=<b>', 'https://klimakarma.app/newsletter/abmelden?t=y&lang=de', "de");
  assert.ok(!evil.html.includes('"onmouseover="'));
  assert.ok(!evil.html.includes("<b>"));
  assert.ok(evil.html.includes("&quot;onmouseover=&quot;"));
  assert.ok(evil.html.includes("&amp;a=&lt;b&gt;"));
});
