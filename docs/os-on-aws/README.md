# Betterway OS on AWS + Cloudflare, $0 for the first months

An optional way to host Betterway OS: one small AWS server reached only through a Cloudflare Tunnel. Use it if the OS
is not already running elsewhere. Nothing in this folder is specific to the website.

## Why this costs $0

- **AWS Free plan.** A new AWS account on the *Free* plan gets $100 in credits at sign-up (up to $200 with the
  onboarding activities) for 6 months, and AWS does not charge the card while the account stays on the Free plan.
  Do not upgrade to the Paid plan, join an AWS Organization or turn on IAM Identity Center during the trial: those end the credits.
- **One small server.** A `t4g.small` (2 vCPU, 2 GB, Graviton) with a 20 GB disk and a public IPv4 address costs
  roughly $18–22 a month on demand, so two months use about $40 of the $100. Check the exact figure for your
  region in the AWS Pricing Calculator; `me-central-1` (UAE) is close to your clients.
- **No load balancer, no NAT.** Traffic arrives through a Cloudflare Tunnel (free), so the server has no open inbound port.
- **Database stays on Supabase** (the OS already uses it; the Supabase free plan covers it).

When the credits run out, either upgrade and pay for the instance, or move to Lightsail at a fixed monthly price.

## Steps

1. **AWS account.** Sign up, pick the **Free plan**, then in Billing → Budgets create a $1 budget with an email alert.
2. **Instance.** EC2 → Launch instance:
   - Amazon Linux 2023, **arm64**, type `t4g.small` (shown as *Free tier eligible*), 20 GB gp3.
   - Security group: **no inbound rules** (the tunnel is outbound). Use EC2 Instance Connect or Session Manager to log in.
3. **Tunnel.** Cloudflare dashboard → Zero Trust → Networks → Tunnels → Create tunnel (cloudflared).
   Public hostname `os.betterwaymortgages.com` → service `http://localhost:3001`. Copy the tunnel token.
4. **On the instance**, put three files in one folder: `bootstrap.sh`, `os.env` (the OS's production variables,
   including `BW_INTAKE_HMAC_SECRET`, `BW_CMS_REVALIDATE_SECRET` and `SUPABASE_SERVICE_ROLE_KEY`, plus
   `CRON_SECRET=<long random>`, `BW_TRUST_CLOUDFLARE=true` and `NEXT_PUBLIC_APP_URL=https://os.betterwaymortgages.com`),
   and `tunnel.token`. Create a read-only deploy token for the OS repository, then:

   ```bash
   sudo OS_REPO_URL=https://<token>@github.com/<org>/BETTERWAYOS bash bootstrap.sh
   ```

   It adds swap, installs Docker and cloudflared, builds and starts the OS with the repo's own `docker-compose.yml`,
   connects the tunnel, and adds a systemd timer that calls the daily backup at 00:00 Dubai.
5. **Point the website at it.** On the website's Cloudflare Worker set
   `NEXT_PUBLIC_OS_URL=https://os.betterwaymortgages.com` (build time) and the secret
   `BW_OS_INTERNAL_URL=https://os.betterwaymortgages.com`, then redeploy. The website's security policy follows the same variable. See
   [../deploy-cloudflare.md](../deploy-cloudflare.md).

## Updates

```bash
sudo bash update.sh   # git pull + rebuild + restart
```
