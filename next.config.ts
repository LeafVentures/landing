import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Der Dev-Server läuft unter http://habit:{port}; ohne Eintrag blockt Next die Chunks und die Seite bleibt leer.
  allowedDevOrigins: ["habit"],
  poweredByHeader: false,
  // Kein von `next dev` erzeugtes AGENTS.md im Repo; Projektregeln stehen in CLAUDE.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
