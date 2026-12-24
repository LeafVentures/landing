import { useId, useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const NOTICE_LINK = "Datenschutzerklärung";

export function JoinForm({ cta = "Kostenlos starten" }: { cta?: string }) {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const noticeId = useId();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    try {
      const { joinWaitlist } = await import("@/lib/waitlist");
      const { status } = await joinWaitlist({ data: { email } });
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
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Das hat nicht geklappt.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div
        role="status"
        className="flex w-full max-w-md items-center gap-3 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3.5 text-left text-sm text-fg"
      >
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-accent-fg">
          <Check className="size-4" />
        </span>
        Fast geschafft: Bitte öffne die Bestätigungs-Mail und klicke auf den Link. Erst danach
        stehst du auf der Warteliste.
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-2.5">
      <form onSubmit={onSubmit} className="flex w-full flex-col gap-2.5 sm:flex-row">
        <Input
          type="email"
          required
          autoComplete="email"
          placeholder="deine@email.de"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="E-Mail"
          aria-describedby={noticeId}
          className="h-12 flex-1 text-base"
        />
        <Button type="submit" size="lg" disabled={pending} className="shrink-0">
          {pending ? "Senden…" : cta}
          {!pending && <ArrowRight />}
        </Button>
      </form>
      {/* Datenschutzhinweis: vor dem Absenden sichtbar, keine Checkbox nötig (Entwurf Recht, 15.12.2026). */}
      <p id={noticeId} className="text-left text-xs leading-relaxed text-muted">
        Mit dem Eintragen willigst du ein, dass wir dir per E-Mail Bescheid geben, sobald KlimaKarma
        in deiner Stadt startet. Du bekommst zuerst eine Bestätigungs-Mail und wirst erst nach dem
        Klick auf den Link eingetragen. Du kannst dich jederzeit abmelden. Mehr dazu in der{" "}
        <a href="/datenschutz/website" className="underline underline-offset-2 hover:text-fg">
          {NOTICE_LINK}
        </a>
        .
      </p>
    </div>
  );
}
