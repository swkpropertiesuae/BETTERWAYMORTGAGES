#!/usr/bin/env bash
# Pull the latest OS code and rebuild in place:  sudo bash update.sh
set -euo pipefail
cd /opt/betterwayos
git pull --ff-only
docker compose --env-file .env.local up -d --build
docker image prune -f
