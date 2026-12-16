import { Leaf, QrCode, MapPin, ArrowRight } from "lucide-react";
import { JoinForm } from "./JoinForm";

// Fallende Blätter im Hintergrund. Negative Delays: jedes Blatt startet mitten in seinem Durchlauf.
// Unterhalb von lg (Hero einspaltig, wie auf dem Handy) bleibt alles exakt wie bisher: 9 Blätter in
// einer absoluten Ebene in der Hero-Section.
// Ab lg (Hero zweispaltig, Desktop) wird die Ebene "fixed" über das ganze Fenster gelegt, mit 18
// größeren, helleren Blättern. Grund: Auf Desktop ist die Hero-Section nur ~940 px hoch, dort wurden
// Blätter auf hohen Fenstern (z. B. 1080 px) unten abgeschnitten.
// left/delay/dur/size = Werte unterhalb lg, dLeft/dDelay/dDur/dSize = Werte ab lg (siehe styles.css).
const LEAVES = [
  { left: "8%", delay: "-2s", dur: "17s", size: 16, dLeft: "3%", dDelay: "-1s", dDur: "18s", dSize: 19 },
  { left: "23%", delay: "-13s", dur: "21s", size: 11, dLeft: "9%", dDelay: "-9s", dDur: "20s", dSize: 14 },
  { left: "44%", delay: "-6s", dur: "19s", size: 14, dLeft: "14%", dDelay: "-4s", dDur: "16s", dSize: 22 },
  { left: "67%", delay: "-17s", dur: "23s", size: 10, dLeft: "19%", dDelay: "-14s", dDur: "23s", dSize: 16 },
  { left: "82%", delay: "-9s", dur: "18s", size: 15, dLeft: "25%", dDelay: "-6s", dDur: "15s", dSize: 25 },
  { left: "93%", delay: "-4s", dur: "20s", size: 12, dLeft: "30%", dDelay: "-11s", dDur: "21s", dSize: 18 },
  { left: "15%", delay: "-15s", dur: "22s", size: 9, dLeft: "36%", dDelay: "-2s", dDur: "13s", dSize: 17 },
  { left: "56%", delay: "-11s", dur: "16s", size: 13, dLeft: "41%", dDelay: "-16s", dDur: "19s", dSize: 24 },
  { left: "75%", delay: "-19s", dur: "24s", size: 10, dLeft: "47%", dDelay: "-7s", dDur: "22s", dSize: 15 },
  { left: "52%", delay: "-12s", dur: "17s", size: 20, dLeft: "52%", dDelay: "-12s", dDur: "17s", dSize: 20, desktopOnly: true },
  { left: "58%", delay: "-3s", dur: "24s", size: 16, dLeft: "58%", dDelay: "-3s", dDur: "24s", dSize: 16, desktopOnly: true },
  { left: "63%", delay: "-9s", dur: "14s", size: 23, dLeft: "63%", dDelay: "-9s", dDur: "14s", dSize: 23, desktopOnly: true },
  { left: "69%", delay: "-5s", dur: "18s", size: 26, dLeft: "69%", dDelay: "-5s", dDur: "18s", dSize: 26, desktopOnly: true },
  { left: "74%", delay: "-15s", dur: "21s", size: 13, dLeft: "74%", dDelay: "-15s", dDur: "21s", dSize: 13, desktopOnly: true },
  { left: "80%", delay: "-8s", dur: "15s", size: 22, dLeft: "80%", dDelay: "-8s", dDur: "15s", dSize: 22, desktopOnly: true },
  { left: "85%", delay: "-1s", dur: "23s", size: 17, dLeft: "85%", dDelay: "-1s", dDur: "23s", dSize: 17, desktopOnly: true },
  { left: "91%", delay: "-13s", dur: "16s", size: 25, dLeft: "91%", dDelay: "-13s", dDur: "16s", dSize: 25, desktopOnly: true },
  { left: "96%", delay: "-6s", dur: "19s", size: 21, dLeft: "96%", dDelay: "-6s", dDur: "19s", dSize: 21, desktopOnly: true },
];

export function Hero() {
  return (
    <section className="relative z-10 px-5 pt-28 pb-16 md:px-10 md:pt-36 md:pb-24">
      {/* floating leaves, purely atmospheric */}
      <div
        aria-hidden
        className="leaf-layer pointer-events-none absolute inset-0 overflow-hidden"
      >
        {LEAVES.map((l, i) => (
          <Leaf
            key={i}
            className={l.desktopOnly ? "leaf leaf-desktop" : "leaf"}
            style={
              {
                "--l": l.left,
                "--d": l.delay,
                "--t": l.dur,
                "--s": l.size + "px",
                "--dl": l.dLeft,
                "--dd": l.dDelay,
                "--dt": l.dDur,
                "--ds": l.dSize + "px",
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rise">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-xs text-muted backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/70" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Start in Stuttgart, Düsseldorf, Berlin &amp; Mannheim
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.75rem,6vw,5rem)] leading-[0.98] tracking-[-0.03em] text-fg">
            Nachhaltigkeit,
            <br />
            die sich{" "}
            <span className="text-accent">wirklich</span> lohnt.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Verdiene <span className="text-fg">Leaves</span> für echte klimafreundliche
            Aktionen im Alltag und löse sie bei lokalen Partnern gegen echte Rabatte ein.
            Verifiziert, kostenlos, direkt vor deiner Haustür.
          </p>

          <div className="mt-9">
            <JoinForm />
          </div>
          <p className="mt-3 text-xs text-subtle">
            100 % kostenlos · Jederzeit kündbar · Kein Spam
          </p>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-5">
            {[
              ["3 %", "zurück bei Partnern"],
              ["1 Leaf", "= 1 Cent, nachvollziehbar"],
              ["4 Städte", "zum Start"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="font-display text-2xl text-fg tnum">{k}</dt>
                <dd className="mt-0.5 text-xs text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="glow-orb" aria-hidden />
          <AppMockup />
        </div>
      </div>
    </section>
  );
}

function AppMockup() {
  return (
    <div className="phone relative w-[280px] rounded-[2.25rem] border border-line bg-bg p-3 sm:w-[310px]">
      <div className="overflow-hidden rounded-[1.65rem] bg-surface">
        {/* status bar */}
        <div className="flex items-center justify-between px-5 pt-4 text-[10px] text-subtle tnum">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <MapPin className="size-3 text-accent" /> Stuttgart
          </span>
        </div>

        {/* balance */}
        <div className="px-5 pt-5">
          <p className="text-xs text-muted">Dein Guthaben</p>
          <div className="mt-1 flex items-end gap-2">
            <span className="grid size-9 place-items-center rounded-xl bg-accent/15 text-accent">
              <Leaf className="size-5" />
            </span>
            <span className="font-display text-4xl leading-none text-fg tnum">1.240</span>
            <span className="pb-1 text-sm text-muted">Leaves</span>
          </div>
          <p className="mt-1 text-[11px] text-subtle">≈ 12,40 € bei Partnern einlösbar</p>
        </div>

        {/* reward card */}
        <div className="mx-4 mt-5 rounded-2xl card-sheen p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-fg">Café Grün</p>
              <p className="text-[11px] text-muted">250 m entfernt</p>
            </div>
            <span className="rounded-lg bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-fg">
              −2,50 €
            </span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-bg/60">
            <div className="h-full w-3/4 rounded-full bg-accent" />
          </div>
          <p className="mt-2 text-[10px] text-subtle">Noch 60 Leaves bis zur nächsten Belohnung</p>
        </div>

        {/* actions */}
        <div className="mx-4 mt-4 mb-5 grid grid-cols-2 gap-2.5">
          <div className="flex items-center justify-center gap-2 rounded-xl bg-accent py-3 text-xs font-semibold text-accent-fg">
            <QrCode className="size-4" /> Scannen
          </div>
          <div className="flex items-center justify-center gap-2 rounded-xl border border-line py-3 text-xs text-fg">
            Partner <ArrowRight className="size-3.5" />
          </div>
        </div>

        {/* tab bar */}
        <div className="flex items-center justify-around border-t border-line bg-elevated/60 px-5 py-3 text-subtle">
          <Leaf className="size-4 text-accent" />
          <MapPin className="size-4" />
          <QrCode className="size-4" />
          <div className="size-4 rounded-full border border-current" />
        </div>
      </div>
    </div>
  );
}
