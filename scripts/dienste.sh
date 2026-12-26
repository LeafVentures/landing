#!/usr/bin/env bash
# Dev-Postfach und Test-Empfänger für das Wiki starten: `npm run dienste` (stoppen: `npm run dienste -- stop`).
set -euo pipefail
cd "$(dirname "$0")/.."

HABIT_IP=$(getent ahostsv4 habit | awk 'NR==1 {print $1}')
export HABIT_IP
# Fester Projektname: alle Worktrees teilen sich dieselben Dienste.
if [ $# -eq 0 ]; then set -- up -d --wait; fi
docker compose -p klimakarma-dev "$@"
