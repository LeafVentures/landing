import { createFileRoute, redirect } from "@tanstack/react-router";

// Alte Adresse der App-Datenschutzerklärung: dauerhaft auf /datenschutz umleiten.
export const Route = createFileRoute("/datenschutz_/app")({
  beforeLoad: () => {
    throw redirect({ to: "/datenschutz", statusCode: 301 });
  },
});
