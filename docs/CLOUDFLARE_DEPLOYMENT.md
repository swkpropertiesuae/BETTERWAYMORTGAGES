# Website deployment: Cloudflare Workers

The website (`betterwaymortgages.com`) runs on Cloudflare Workers through OpenNext. The OS
(`os.betterwaymortgages.com`) runs on AWS; see `docs/AWS_CLOUDFLARE_DEPLOYMENT.md` in the BETTERWAYOS repo.
Each push to `main` deploys the website (`.github/workflows/deploy-cloudflare.yml`).

Steps 1–4 are one-time. The domain must already be **Active** in Cloudflare.

## 1. API token

Cloudflare → My Profile → API Tokens → Create Token → template **Edit Cloudflare Workers**.
Add permissions **Account → D1 → Edit** and **Account → Workers R2 Storage → Edit**.
Copy the token and the **Account ID** (Workers & Pages overview, right side).

## 2. GitHub secrets

This repository → Settings → Secrets and variables → Actions:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Then Actions → **Deploy website to Cloudflare** → Run workflow. The first deploy creates the
R2 bucket `betterway-mortgages-cache` and the D1 database `betterway-mortgages-tags` by itself.

## 3. Worker secrets

Cloudflare → Workers & Pages → `betterway-mortgages` → Settings → Variables and Secrets → add as **Secret**:

| Name | Value |
| --- | --- |
| `BW_CLOUDFLARE_EDGE_SECRET` | the same value as in the OS secret (`betterway-os/production`) |
| `BW_INTAKE_HMAC_SECRET` | the same value as in the OS secret |
| `BW_CMS_REVALIDATE_SECRET` | the same value as in the OS secret |

Add any tracking IDs the site uses as plain variables. Run the workflow again after changing them.

## 4. Custom domains

Same Worker → Settings → Domains & Routes → Add → Custom domain: `betterwaymortgages.com`, then `www.betterwaymortgages.com`.
Cloudflare creates the DNS records and certificates. Delete any old `A`/`CNAME` records for those
two names first (for example records pointing at Vercel or GoDaddy), or the add fails.

## Check

Open `https://betterwaymortgages.com`, send a test enquiry, and confirm it reaches the OS.
