#!/usr/bin/env bash
# Browser-Tests gegen den Production-Build (`npm run build` vorher) mit eigenem Postfach und eigenem Test-Empfänger für das Wiki.
# Alles auf freien Ports: mehrere Läufe und der Dev-Server stören sich nicht. Argumente gehen an Playwright.
set -euo pipefail
cd "$(dirname "$0")/.."

HABIT_IP=$(getent ahostsv4 habit | awk 'NR==1 {print $1}')
export HABIT_IP SMTP_PORT=0 POSTFACH_PORT=0 WIKI_PORT=0
dienste() { docker compose -p "klimakarma-e2e-$$" "$@"; }
port() { dienste port "$1" "$2" | sed 's/.*://'; }

# Lädt den Browser nur nach, wenn die Version aus package.json fehlt.
npx playwright install --only-shell chromium

trap 'dienste down -v -t 1 >/dev/null 2>&1' EXIT
dienste up -d --wait

SMTP_URL="smtp://habit:$(port postfach 1025)"
POSTFACH_URL="http://habit:$(port postfach 8025)"
WIKI_URL="http://habit:$(port wiki 8080)"
WIKI_API_TOKEN=test
freier_port() { node -e 'const s=require("net").createServer().listen(0,()=>{console.log(s.address().port);s.close()})'; }
SITE_URL="http://habit:$(freier_port)"
OHNE_MAIL_URL="http://habit:$(freier_port)"
OHNE_WIKI_URL="http://habit:$(freier_port)"
OHNE_BEIDES_URL="http://habit:$(freier_port)"
export SMTP_URL POSTFACH_URL WIKI_URL WIKI_API_TOKEN SITE_URL OHNE_MAIL_URL OHNE_WIKI_URL OHNE_BEIDES_URL

npx playwright test "$@"
