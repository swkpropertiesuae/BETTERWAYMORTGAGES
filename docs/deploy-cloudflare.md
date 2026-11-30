# Deploying the website on Cloudflare Workers (free plan)

The site runs on Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare).
Everything below fits Cloudflare's free tiers.

| Piece | Cloudflare product | Free allowance | This site |
|---|---|---|---|
| Pages, API routes | Workers | 100,000 requests/day, 64 MiB script | ~10 MiB script |
| Images, PDFs, JS | Workers static assets | Free, unlimited requests | 116 MB, ~420 files |
| 60-second page cache (hot offers, CMS feed) | R2 | 10 GB storage, 1M writes/month | a few MB |
| `revalidateTag` from the CMS webhook | D1 | 5 GB, 100k writes/day | a few rows |

Workers Queues is a paid product, so revalidation uses the in-memory queue.

## Automatic deploys (GitHub Actions)

`.github/workflows/deploy-cloudflare.yml` deploys on every push to `main`, and from
Actions → Deploy to Cloudflare → Run workflow. It creates the R2 bucket and D1 database
on its first run, so steps 2–4 below happen for you. Add these repository secrets first:

- `CLOUDFLARE_API_TOKEN`: dash.cloudflare.com → My Profile → API Tokens → Create Token →
  "Edit Cloudflare Workers" template, then add **D1: Edit** and **Workers R2 Storage: Edit**.
- `CLOUDFLARE_ACCOUNT_ID`: Workers & Pages overview, right-hand column.
- Optional: `BW_INTAKE_HMAC_SECRET`, `BW_CMS_REVALIDATE_SECRET`, `BW_OS_INTERNAL_URL`
  (pushed as Worker secrets), and repository *variables* `NEXT_PUBLIC_*` for build time.

R2 still needs to be turned on once in the dashboard (step 2).

## One-time setup (manual deploys)

1. Log in: `npx wrangler login` (or set `CLOUDFLARE_API_TOKEN`).
2. Turn on R2 in the dashboard (R2 asks for a card on file even on the free tier; nothing is charged inside the free allowance).
3. Create the storage:

   ```bash
   npx wrangler r2 bucket create betterway-mortgages-cache
   npx wrangler d1 create betterway-mortgages-tags
   ```

   Put the D1 `database_id` it prints into `wrangler.jsonc` (replace `REPLACE_WITH_D1_ID`).
4. Secrets (same values as on Vercel):

   ```bash
   npx wrangler secret put BW_INTAKE_HMAC_SECRET
   npx wrangler secret put BW_CMS_REVALIDATE_SECRET
   npx wrangler secret put BW_OS_INTERNAL_URL
   ```

   Public values (`NEXT_PUBLIC_*`) are read at build time: export them in the shell before `npm run cf:deploy`.

## Deploy

```bash
npm run cf:deploy
```

Test locally in the Workers runtime first with `npm run cf:preview` (http://localhost:8787).

## Domain

Add `betterwaymortgages.com` to Cloudflare (free plan), change the nameservers at the registrar,
then attach the domain to the `betterway-mortgages` Worker under Workers → Settings → Domains & Routes.
Keep Vercel running until the Cloudflare URL is checked, then switch DNS.
