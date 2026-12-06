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

## Current setup (Git-connected Worker)

The `betterway-mortgages` Worker is connected to this repository through Workers Builds:

- **Trigger:** every push to `main` runs `npx opennextjs-cloudflare build` then `npx opennextjs-cloudflare deploy` (Node 22, build cache on).
- **Storage:** R2 bucket `betterway-mortgages-cache` and D1 database `betterway-mortgages-tags` exist; the D1 id is in `wrangler.jsonc`. The deploy step creates the `revalidations` table itself.
- **URL before a custom domain:** https://betterway-mortgages.swkpropertiesuae88.workers.dev
- Build logs: Workers & Pages → betterway-mortgages → Deployments.

Still to do by hand: the secrets in step 4 below, and any `NEXT_PUBLIC_*` values (Workers & Pages → betterway-mortgages → Settings → Build → Variables, because they are read at build time).

## One-time setup (manual alternative)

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
