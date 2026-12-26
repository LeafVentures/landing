import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Der Dev-Server läuft unter http://habit:{port}; ohne Eintrag blockt Next die Chunks und die Seite bleibt leer.
  allowedDevOrigins: ["habit"],
  poweredByHeader: false,
  // Kein von `next dev` erzeugtes AGENTS.md im Repo; Projektregeln stehen in CLAUDE.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // 301 wie auf der bisherigen Seite; `permanent: true` wäre 308.
  redirects: async () => [{ source: "/datenschutz/app", destination: "/datenschutz", statusCode: 301 }],
  // Die Datei hat keine Endung; Apple erwartet JSON.
  headers: async () => [
    { source: "/.well-known/apple-app-site-association", headers: [{ key: "Content-Type", value: "application/json" }] },
  ],
};

export default nextConfig;
