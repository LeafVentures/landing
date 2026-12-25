#!/usr/bin/env bash
# Browser-Tests gegen den Production-Build (`npm run build` vorher) mit eigener Wegwerf-Datenbank und eigenem Postfach.
# Alles auf freien Ports: mehrere Läufe und der Dev-Server stören sich nicht. Argumente gehen an Playwright.
set -euo pipefail
cd "$(dirname "$0")/.."

HABIT_IP=$(getent ahostsv4 habit | awk 'NR==1 {print $1}')
export HABIT_IP DB_PORT=0 SMTP_PORT=0 POSTFACH_PORT=0
dienste() { docker compose -p "klimakarma-e2e-$$" "$@"; }
port() { dienste port "$1" "$2" | sed 's/.*://'; }

# Lädt den Browser nur nach, wenn die Version aus package.json fehlt.
npx playwright install --only-shell chromium

trap 'dienste down -v -t 1 >/dev/null 2>&1' EXIT
dienste up -d --wait

DATABASE_URL="postgresql://postgres:postgres@habit:$(port db 5432)/postgres"
SMTP_URL="smtp://habit:$(port postfach 1025)"
POSTFACH_URL="http://habit:$(port postfach 8025)"
freier_port() { node -e 'const s=require("net").createServer().listen(0,()=>{console.log(s.address().port);s.close()})'; }
SITE_URL="http://habit:$(freier_port)"
OHNE_MAIL_URL="http://habit:$(freier_port)"
export DATABASE_URL SMTP_URL POSTFACH_URL SITE_URL OHNE_MAIL_URL

npx prisma migrate deploy
npx playwright test "$@"
