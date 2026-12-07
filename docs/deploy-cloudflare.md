# Deploying the website on Cloudflare

The site runs on a Cloudflare Worker through [OpenNext](https://opennext.js.org/cloudflare). Everything below fits
Cloudflare's free tiers.

| Piece | Cloudflare product | Free allowance | This site |
|---|---|---|---|
| Pages and API routes | Workers | 100,000 requests a day, 64 MiB script | about 10 MiB |
| Images, PDFs, scripts | Workers static assets | Unlimited requests | about 120 MB |
| 60-second page cache (offers, CMS feed) | R2 bucket `betterway-mortgages-cache` | 10 GB, 1M writes a month | a few MB |
| Cache tags for CMS updates | D1 database `betterway-mortgages-tags` | 5 GB, 100k writes a day | a few rows |

## How deploys happen

The Worker `betterway-mortgages` is connected to this repository through Workers Builds. Every push to `main` runs
`npx opennextjs-cloudflare build` and then `npx opennextjs-cloudflare deploy` on Node 22. Build logs are under
**Workers & Pages → betterway-mortgages → Deployments**. A failed build leaves the previous version live.

To deploy by hand instead: `npx wrangler login`, then `npm run cf:deploy`. To try the Workers build locally first:
`npm run cf:preview` (http://localhost:8787).

## Domain: move it without touching email

The domain's email runs on Google Workspace. The records below must stay exactly as they are during and after the move:

- the five MX records (`aspmx.l.google.com` with priority 1, `alt1` and `alt2` with priority 5, `alt3` and `alt4` with priority 10)
- the TXT records: SPF (`v=spf1 …`) and `google-site-verification=…`
- the `_autodiscover._tcp` SRV record, `_domainconnect`, and the `mail`, `email`, `webmail`, `cpanel`, `webdisk`
  and `whm` records

Only two records belong to the website: the apex `A` record and the `www` CNAME.

A Worker can only use a domain that sits in the same Cloudflare account. If the domain is in another account:

1. **Back up.** In the account that has the domain now: **DNS → Records → Import and Export → Export**.
2. **Add the domain** in the Worker's account: **Add a domain**, Free plan, enter DNS records manually.
3. **Import** the exported file (**DNS → Records → Import and Export → Import**). Check the record count matches,
   with every MX and TXT record present.
4. **Change the nameservers** at the registrar to the two Cloudflare shows for the new zone.
5. **Wait until the zone shows Active**, then send and receive a test email.

## Attach the Worker

1. In the zone's **DNS → Records**, delete only the apex `A` record and the `www` CNAME.
2. **Workers & Pages → betterway-mortgages → Settings → Domains & Routes → Add → Custom domain**: add
   `betterwaymortgages.com`, then `www.betterwaymortgages.com`. Cloudflare creates the records and certificates.
3. Open both addresses and check the padlock.

To roll back: remove the custom domains and re-create the two deleted records with their old values.

## Variables and secrets

**Secrets** (Settings → Variables and Secrets, type *Secret*). These survive Git deploys:

| Name | Purpose |
|---|---|
| `BW_INTAKE_HMAC_SECRET` | Signs every request to Betterway OS. Same value on the OS. |
| `BW_OS_INTERNAL_URL` | Server-side Betterway OS address |
| `BW_CMS_REVALIDATE_SECRET` | Lets Betterway OS refresh cached pages. Same value on the OS. |
| `BW_CLOUDFLARE_EDGE_SECRET` | Sent on every call to Betterway OS, which refuses requests without it. Same value on the OS. |
| `BW_LEAD_FALLBACK_WEBHOOK_URL` | Optional: where leads go if the OS cannot be reached |
| `META_CAPI_ACCESS_TOKEN` | Optional: Meta Conversions API |

Plain-text variables added in the dashboard are replaced on the next Git deploy, so store server values as secrets.

**Build variables** (Settings → Build → Variables and secrets). `NEXT_PUBLIC_*` values are read while building, so a
change needs a new deploy:

- `NEXT_PUBLIC_SITE_URL`: the canonical website address, `https://betterwaymortgages.ae` by default. The site
  also answers on `betterwaymortgages.com` (both are listed in `SITE.domains`); attach whichever domains are in
  the account as custom domains. Email stays on `betterwaymortgages.com`.
- `NEXT_PUBLIC_OS_URL`: the live Betterway OS address
- analytics and verification IDs: see `.env.example` and [DIGITAL_MARKETING_SETUP.md](DIGITAL_MARKETING_SETUP.md)

A long random secret can be made with `openssl rand -hex 32`, a password manager (64 letters and numbers), or the
browser console:
`[...crypto.getRandomValues(new Uint8Array(32))].map(b=>b.toString(16).padStart(2,'0')).join('')`.

## Setting up from nothing

Only needed for a new Cloudflare account:

```bash
npx wrangler login
npx wrangler r2 bucket create betterway-mortgages-cache
npx wrangler secret put BW_INTAKE_HMAC_SECRET
npx wrangler secret put BW_OS_INTERNAL_URL
npx wrangler secret put BW_CMS_REVALIDATE_SECRET
npx wrangler secret put BW_CLOUDFLARE_EDGE_SECRET
npm run cf:deploy
```

R2 must be switched on once in the dashboard. It asks for a card even on the free tier; nothing is charged within the
allowance. The deploy step creates the D1 database `betterway-mortgages-tags` (found by name, so `wrangler.jsonc` holds no
database ID) and its `revalidations` table itself.
