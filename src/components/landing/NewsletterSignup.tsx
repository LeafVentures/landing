import { useId, useState } from "react";
import { toast } from "sonner";
import { Check, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** Newsletter-Anmeldung (Double-Opt-in), unabhängig von der Warteliste. */
export function NewsletterSignup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [locale, setLocale] = useState<"de" | "en">("de");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const noticeId = useId();
  const formId = useId();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    try {
      const { subscribeNewsletter } = await import("@/lib/newsletter");
      const { status } = await subscribeNewsletter({ data: { email, website, locale } });
      if (status === "pending") {
        setDone(true);
        setEmail("");
      } else if (status === "invalid") {
        toast.error("Bitte eine gültige E-Mail eingeben.");
      } else if (status === "mail_unavailable") {
        toast.error("Die Anmeldung ist gerade nicht möglich. Bitte versuch es später erneut.");
      } else {
        toast.error("Das hat nicht geklappt. Bitte versuch es später erneut.");
      }
    } catch {
      toast.error("Das hat nicht geklappt. Bitte versuch es später erneut.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      id="newsletter"
      aria-labelledby={formId + "-title"}
      className="border-t border-line/70 bg-bg px-5 py-16 md:px-10"
    >
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <h2 id={formId + "-title"} className="font-display text-3xl tracking-[-0.02em] text-fg">
          {locale === "en" ? "Climate news. Once a week." : "Klima-News. Einmal pro Woche."}
        </h2>
        <p className="mt-3 text-muted">
          {locale === "en"
            ? "The KlimaKarma newsletter: clear facts, no panic — straight to your inbox."
            : "Der KlimaKarma-Newsletter: klare Fakten, keine Panik — direkt in dein Postfach."}
        </p>

        {done ? (
          <div
            role="status"
            className="mt-6 flex w-full max-w-md items-center gap-3 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3.5 text-left text-sm text-fg"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-accent-fg">
              <Check className="size-4" />
            </span>
            Fast geschafft: Falls die Anmeldung möglich ist, bekommst du eine Bestätigungs-Mail.
            Erst nach dem Klick auf den Link bist du angemeldet.
          </div>
        ) : !open ? (
          <Button type="button" size="lg" className="mt-6" onClick={() => setOpen(true)} aria-expanded={false}>
            <Mail />
            Newsletter abonnieren
          </Button>
        ) : (
          <div className="mt-6 flex w-full max-w-md flex-col gap-2.5">
            <div role="radiogroup" aria-label="Sprache des Newsletters / Newsletter language" className="flex items-center gap-2 text-xs text-muted">
              <span>Sprache / Language:</span>
              {(["de", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  role="radio"
                  aria-checked={locale === l}
                  onClick={() => setLocale(l)}
                  className={
                    "rounded-md border px-2 py-0.5 uppercase transition-colors " +
                    (locale === l ? "border-accent bg-accent/10 text-fg" : "border-line hover:text-fg")
                  }
                >
                  {l}
                </button>
              ))}
              <span className="ml-auto">{locale === "en" ? "weekly" : "wöchentlich"}</span>
            </div>
            <form onSubmit={onSubmit} className="flex w-full flex-col gap-2.5 sm:flex-row">
              <Input
                type="email"
                required
                autoComplete="email"
                placeholder="deine@email.de"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="E-Mail für den Newsletter"
                aria-describedby={noticeId}
                className="h-12 flex-1 text-base"
              />
              {/* Honeypot: für Menschen unsichtbar, Bots füllen es oft aus. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Website
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </label>
              </div>
              <Button type="submit" size="lg" disabled={pending} className="shrink-0">
                {pending ? (locale === "en" ? "Sending…" : "Senden…") : locale === "en" ? "Subscribe" : "Anmelden"}
              </Button>
            </form>
            <p id={noticeId} className="text-left text-xs leading-relaxed text-muted">
              {locale === "en" ? (
                <>
                  By subscribing you agree to receive the weekly KlimaKarma newsletter by email. You
                  will first receive a confirmation email and are only subscribed after clicking the
                  link. You can unsubscribe at any time via the unsubscribe link in every email. More
                  in the{" "}
                  <a href="/datenschutz/website" className="underline underline-offset-2 hover:text-fg">
                    privacy policy
                  </a>
                  .
                </>
              ) : (
                <>
                  Mit dem Anmelden willigst du ein, den wöchentlichen KlimaKarma-Newsletter per E-Mail
                  zu erhalten. Du bekommst zuerst eine Bestätigungs-Mail und bist erst nach dem Klick
                  auf den Link angemeldet. Du kannst dich jederzeit über den Abmeldelink in jeder Mail
                  abmelden. Mehr dazu in der{" "}
                  <a href="/datenschutz/website" className="underline underline-offset-2 hover:text-fg">
                    Datenschutzerklärung
                  </a>
                  .
                </>
              )}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
