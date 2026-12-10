#!/usr/bin/env bash
# Betterway OS on one EC2 instance (Amazon Linux 2023, arm64 t4g.small), served only through a Cloudflare Tunnel.
# Run once as root on a fresh instance (see README.md in this folder).
# Set OS_REPO_URL to the Betterway OS clone URL (a private repo needs a read-only deploy token in the URL), e.g.
#   sudo OS_REPO_URL=https://<token>@github.com/<org>/BETTERWAYOS bash bootstrap.sh
# Needs two files next to it (never commit them):
#   os.env           -> the OS's production environment, plus CRON_SECRET, BW_CLOUDFLARE_EDGE_SECRET and BW_TRUST_CLOUDFLARE=true
#   tunnel.token     -> the Cloudflare Tunnel token from Zero Trust -> Networks -> Tunnels
set -euo pipefail
KIT="$(cd "$(dirname "$0")" && pwd)"
cd "$KIT"
[ -s os.env ] || { echo "missing os.env"; exit 1; }
[ -s tunnel.token ] || { echo "missing tunnel.token"; exit 1; }
[ -n "${OS_REPO_URL:-}" ] || [ -d /opt/betterwayos/.git ] || { echo "set OS_REPO_URL"; exit 1; }

# 2 GB swap: next build needs more than the 2 GB of RAM on a t4g.small.
if ! swapon --show | grep -q /swapfile; then
  fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

dnf -y install docker git
systemctl enable --now docker
mkdir -p /usr/local/lib/docker/cli-plugins
curl -fsSL "https://github.com/docker/compose/releases/latest/download/docker-compose-linux-$(uname -m)" \
  -o /usr/local/lib/docker/cli-plugins/docker-compose
chmod +x /usr/local/lib/docker/cli-plugins/docker-compose

# App
if [ ! -d /opt/betterwayos/.git ]; then
  git clone --depth 1 "$OS_REPO_URL" /opt/betterwayos
fi
install -m 600 os.env /opt/betterwayos/.env.local
cd /opt/betterwayos
docker compose --env-file .env.local up -d --build

# Cloudflare Tunnel: outbound only, so the instance needs no open inbound port.
curl -fsSL "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-$(uname -m).rpm" -o /tmp/cloudflared.rpm
dnf -y install /tmp/cloudflared.rpm
cloudflared service install "$(cat "$KIT/tunnel.token")"

# Daily backup at 00:00 Dubai (20:00 UTC).
cat > /etc/systemd/system/betterway-backup.service <<'UNIT'
[Unit]
Description=Betterway OS daily backup
[Service]
Type=oneshot
EnvironmentFile=/opt/betterwayos/.env.local
ExecStart=/usr/bin/curl -fsS -H "Authorization: Bearer ${CRON_SECRET}" -H "X-Betterway-Edge-Secret: ${BW_CLOUDFLARE_EDGE_SECRET}" http://127.0.0.1:3001/api/v1/utilities/daily-backup
UNIT
cat > /etc/systemd/system/betterway-backup.timer <<'UNIT'
[Unit]
Description=Run Betterway OS daily backup at 20:00 UTC
[Timer]
OnCalendar=*-*-* 20:00:00 UTC
Persistent=true
[Install]
WantedBy=timers.target
UNIT
systemctl daemon-reload
systemctl enable --now betterway-backup.timer

echo "Done. Check: docker compose -f /opt/betterwayos/docker-compose.yml ps && curl -s localhost:3001/api/health"
