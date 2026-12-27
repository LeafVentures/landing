import type { NextConfig } from "next";

// Sicherheits-Header für alle Antworten. Next.js liefert eigene Inline-Skripte und -Styles zur Hydration aus, dazu kommt
// das Inline-Skript auf /auth/callback; ohne Nonce (der alle Seiten dynamisch machen würde) braucht es 'unsafe-inline'.
// 'unsafe-eval' nur für `next dev` (React Refresh).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const sicherheitsHeader = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Der Dev-Server läuft unter http://habit:{port}; ohne Eintrag blockt Next die Chunks und die Seite bleibt leer.
  allowedDevOrigins: ["habit"],
  poweredByHeader: false,
  // Kein von `next dev` erzeugtes AGENTS.md im Repo; Projektregeln stehen in CLAUDE.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // 301 wie auf der bisherigen Seite; `permanent: true` wäre 308.
  redirects: async () => [{ source: "/datenschutz/app", destination: "/datenschutz", statusCode: 301 }],
  // `next dev` schreibt sonst jede Adresse samt Token ins Terminal; `next start` protokolliert keine Anfragen.
  logging: { incomingRequests: { ignore: [/^\/auth\/callback/] } },
  // Die Datei hat keine Endung; Apple erwartet JSON.
  headers: async () => [
    { source: "/:path*", headers: sicherheitsHeader },
    { source: "/.well-known/apple-app-site-association", headers: [{ key: "Content-Type", value: "application/json" }] },
    // Die Adresse trägt Tokens aus Auth-Mails. Als Kopfzeile gilt `no-referrer` schon für die ersten Dateien, die die Seite lädt.
    // Steht nach der allgemeinen Regel, damit `no-referrer` deren `Referrer-Policy` ersetzt.
    {
      source: "/auth/callback",
      headers: [
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "Cache-Control", value: "no-store" },
      ],
    },
  ],
};

export default nextConfig;
