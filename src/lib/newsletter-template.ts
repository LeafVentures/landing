/**
 * Vorlage für eine Newsletter-Ausgabe (wöchentlich), Deutsch oder Englisch.
 * Optionaler 16:9-Titelbild-Slot. Kein Versand hier — nur Rendern (Betreff, Text, HTML, Header).
 */
import {
  newsletterListHeaders,
  nlLocale,
  nlUrls,
  type NewsletterLocale,
} from "./newsletter-core";

export interface NewsletterHeroImage {
  url: string;
  alt: string;
}

export interface NewsletterIssueInput {
  siteUrl: string;
  unsubToken: string;
  locale?: unknown;
  subject: string;
  /** Überschrift der Ausgabe. */
  title: string;
  /** Absätze als reiner Text (werden escaped). */
  paragraphs: string[];
  heroImage?: NewsletterHeroImage;
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Nur https-URLs ohne Anführungszeichen/Whitespace/Steuerzeichen. Sonst kein Bild. */
export function safeHttpsUrl(url: unknown): string | null {
  if (typeof url !== "string") return null;
  const u = url.trim();
  if (u.length > 2048) return null;
  // eslint-disable-next-line no-control-regex
  if (/[\s"'<>\u0000-\u001f\u007f]/.test(u)) return null;
  try {
    const parsed = new URL(u);
    if (parsed.protocol !== "https:" || !parsed.hostname) return null;
  } catch {
    return null;
  }
  return u;
}

export const HERO_WIDTH = 600;
export const HERO_HEIGHT = 338; // 600 * 9 / 16 ≈ 337.5

function heroHtml(hero: NewsletterHeroImage | undefined): string {
  if (!hero) return "";
  const url = safeHttpsUrl(hero.url);
  if (!url) return "";
  const alt = esc(typeof hero.alt === "string" ? hero.alt : "");
  return (
    '<tr><td style="padding:0 0 20px 0">' +
    '<img src="' + esc(url) + '" alt="' + alt + '" width="' + HERO_WIDTH + '" height="' + HERO_HEIGHT + '" ' +
    'style="display:block;width:100%;max-width:' + HERO_WIDTH + 'px;height:auto;aspect-ratio:16 / 9;object-fit:cover;border:0" />' +
    "</td></tr>"
  );
}

export function renderNewsletterIssue(input: NewsletterIssueInput) {
  const locale: NewsletterLocale = nlLocale(input.locale);
  const en = locale === "en";
  const unsubUrl = nlUrls(input.siteUrl, "", input.unsubToken, locale).unsubUrl;
  const unsubApiUrl = nlUrls(input.siteUrl, "", input.unsubToken).unsubApiUrl;
  const footer = en
    ? "You receive this email because you subscribed to the weekly KlimaKarma newsletter. Unsubscribe:"
    : "Du erhältst diese E-Mail, weil du den wöchentlichen KlimaKarma-Newsletter abonniert hast. Abmelden:";
  const unsubLabel = en ? "Unsubscribe" : "Abmelden";

  const text = [
    input.title,
    "",
    ...input.paragraphs.flatMap((p) => [p, ""]),
    "—",
    footer,
    unsubUrl,
    "",
    "KlimaKarma · team@klimakarma.app",
  ].join("\n");

  const html =
    '<!doctype html><html lang="' + locale + '"><body style="margin:0;padding:0;background:#ffffff">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">' +
    '<table role="presentation" width="' + HERO_WIDTH + '" cellpadding="0" cellspacing="0" style="width:100%;max-width:' + HERO_WIDTH + 'px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">' +
    heroHtml(input.heroImage) +
    '<tr><td style="padding:0 16px"><h1 style="font-size:24px;line-height:1.3;margin:0 0 16px 0">' + esc(input.title) + "</h1>" +
    input.paragraphs.map((p) => '<p style="font-size:16px;line-height:1.5;margin:0 0 12px 0">' + esc(p) + "</p>").join("") +
    '<p style="font-size:12px;color:#666;margin:24px 0 4px 0">' + footer + ' <a href="' + esc(unsubUrl) + '">' + unsubLabel + "</a></p>" +
    '<p style="font-size:12px;color:#666;margin:0 0 16px 0">KlimaKarma · team@klimakarma.app</p>' +
    "</td></tr></table></td></tr></table></body></html>";

  return {
    subject: input.subject,
    text,
    html,
    headers: newsletterListHeaders(unsubApiUrl, locale),
  };
}
