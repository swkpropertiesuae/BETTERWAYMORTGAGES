# Betterway Mortgages: betterwaymortgages.ae

The public website of Betterway Mortgages, a licensed mortgage broker in Dubai. It is built with Next.js 15 (App Router),
React 19 and Tailwind v4. It runs on a Cloudflare Worker through OpenNext and is connected to **Betterway OS**, the
back-office system that holds leads, cases, client documents and partner accounts.

| | |
|---|---|
| Live site | https://betterwaymortgages.ae |
| Hosting | Cloudflare Workers (`betterway-mortgages`), deployed on every push to `main`: see [docs/deploy-cloudflare.md](docs/deploy-cloudflare.md) |
| Back office | Betterway OS (separate repository). The site talks to it only from the server, never from the browser |
| CI | GitHub Actions `CI`: type check, tests, production build, internal link check |

## Run it

```bash
npm ci
npm run dev                       # http://localhost:3000
npm test                          # 87 unit tests (maths, routes, compliance, relay, redirects)
npx tsc --noEmit                  # type check
npm run build                     # production build (454 routes, 433 prerendered HTML pages)
node scripts/check-links.mjs      # after build: every internal link resolves
npm run cf:preview                # the same build inside the Workers runtime, http://localhost:8787
```

Copy `.env.example` to `.env.local` for local work. Every variable is optional locally; without
`BW_OS_INTERNAL_URL` the forms and portals report that the office system is unreachable.

## What the site does

- **Mortgage information:** products, calculators and tools, bank pages, off-plan handover projects, communities,
  non-resident country guides, affordability, advisory and guides. All figures come from `src/lib/math.ts`
  (CBUAE and DLD formulas: EMI, 50% DBR, LTV caps, cash to close, exit-fee cap and more).
- **Rates stay private.** Bank pages and `/rates` show lender features, not rate tables. Visitors ask for their rates
  through a request form and an advisor replies with figures for their profile.
- **EIBOR:** `/api/market/eibor` asks CBUAE for today's fixing. CBUAE answers our hosting with a bot check, so the site
  normally shows the saved, dated snapshot (`src/data/eibor-snapshot.json`); the reason is in the Worker's log. The
  `Refresh EIBOR snapshot` workflow runs each weekday. CBUAE blocks its daily figures there too, so it reads the
  official yearly workbook, which CBUAE updates each month. A warning means the saved fixing is over 7 days old; red
  means over 40 days. To add a newer day, open Actions, `Refresh EIBOR snapshot`, Run workflow, and copy one day's
  rates from the [CBUAE EIBOR page](https://centralbank.ae/en/forex-eibor/eibor-rates/). The commit to `main` redeploys
  the site.
- **Apply and sign in** open the [Betterway Hub](https://hub.betterwaymortgages.ae), the one place where clients and
  partners apply, sign in, upload documents, follow cases and write to the team. `/apply` and `/partners/register`
  explain the steps and lead there; the old sign-in and dashboard addresses redirect there.
- **Live chat:** a visitor's message appears at once under Enquiries in Betterway OS, and the team's answer appears in
  the chat within seconds, also when the visitor has moved to another page.
- **Services** (`/services`): valuation booking, conveyancing and transfer, and mortgage life and home insurance.
  Each booking reaches Betterway OS as a lead.
- **Languages:** English, Arabic (right-to-left), Russian, Chinese, French and Spanish, linked with `hreflang`.
  The chat too; the Hub is English only.

How the site and Betterway OS connect, and how that connection is secured, is in
[docs/PORTALS_AND_OS.md](docs/PORTALS_AND_OS.md).

## Where things live

| Area | Path |
|---|---|
| Company facts (name, licence, phones, emails, socials, OS address) | `src/data/site.ts` |
| Products, banks, calculators, projects, communities, countries | `src/data/*.ts` |
| Mortgage maths | `src/lib/math.ts` |
| Registered prices by area, and the sums built on them | `src/data/area-prices.json`, `src/lib/area-costs.ts` |
| Villa and townhouse prices by community | `src/data/villa-prices.json`, `src/lib/villa-prices.ts` |
| Arabic area, bank and calculator pages: the text, then the sums | `src/data/ar-areas.ts`, `src/data/ar-bank-terms.ts`, `src/data/ar-calcs.ts`, `src/lib/ar-areas.ts`, `src/lib/ar-banks.ts` |
| Mortgage pages: text, then tables and sums | `src/data/products.ts`, `src/data/countries.ts`, `src/lib/mortgage-figures.ts`, `src/lib/country-figures.ts` |
| Exchange rates for buyers abroad | `src/data/exchange-rates.json` |
| What each bank publishes about its home loans (never rates), and the comparisons | `src/data/bank-terms.ts`, `src/lib/bank-terms.ts` |
| Off-plan projects: the list, the official sales records, and the handover sums | `src/data/handover.ts`, `src/data/project-records.json`, `src/lib/project-records.ts` |
| Route inventory (377 URLs; feeds the sitemaps and `/sitemap`) | `src/lib/routes.ts` |
| Pages | `src/app/(en)` (English plus `ru`, `zh`, `fr`, `es`), `src/app/(ar)/ar` (Arabic) |
| Portals, application and service forms | `src/components/portal/` |
| Server routes | `src/app/api/` (`apply`, `portal`, `partner`, `os`, `cms`, `market`, `aeo-knowledge.json`) |
| Relay to Betterway OS | `src/lib/os-relay.ts` |
| Form protection (origin check, size limit, rate limit, honeypot) | `src/lib/api-guard.ts` |
| Brand tokens and styles | `src/app/globals.css`, `src/app/brand.css`, [docs/BRAND_SYSTEM.md](docs/BRAND_SYSTEM.md) |
| Security headers and content security policy | `next.config.mjs` |
| Workers configuration | `wrangler.jsonc`, `open-next.config.ts` |

## Documents

| Document | What it covers |
|---|---|
| [docs/deploy-cloudflare.md](docs/deploy-cloudflare.md) | Hosting, the domain move that keeps Google Workspace email intact, variables and secrets |
| [docs/PORTALS_AND_OS.md](docs/PORTALS_AND_OS.md) | Application, client portal, partner portal, services and private rates, and their link to Betterway OS |
| [docs/DIGITAL_MARKETING_SETUP.md](docs/DIGITAL_MARKETING_SETUP.md) | Lead pipeline, conversion tracking, UTM rules, SEO, AEO and GEO |
| [docs/GROWTH_AND_SECURITY_PLAN.md](docs/GROWTH_AND_SECURITY_PLAN.md) | One-time setup outside the code, search strategy, 90-day plan, quarterly security checks |
| [docs/BRAND_SYSTEM.md](docs/BRAND_SYSTEM.md) | Colours, type, photography, motion and voice |
| [docs/HISTORY.md](docs/HISTORY.md) | What changed, release by release |
| [docs/os-on-aws/README.md](docs/os-on-aws/README.md) | Optional: run Betterway OS on one AWS server behind a Cloudflare Tunnel |

**Keeping documents current:** a change that alters behaviour, a route, a variable or a deployment step updates the
matching document in the same pull request, and adds a line to `docs/HISTORY.md`. GitHub documents name roles
("advisor", "office admin"), never people; `src/lib/docs-hygiene.test.ts` fails CI if a team member's name or a
personal path appears in them.

## Before and after launch

1. **Domain:** move `betterwaymortgages.ae` into the Cloudflare account that holds the Worker, then attach it
   (steps in [docs/deploy-cloudflare.md](docs/deploy-cloudflare.md)).
2. **Secrets:** set `BW_INTAKE_HMAC_SECRET` (the same value on the site and on Betterway OS), `BW_OS_INTERNAL_URL`
   and `BW_CMS_REVALIDATE_SECRET` on the Worker, and `NEXT_PUBLIC_OS_URL` as a build variable.
3. **Betterway OS:** `SUPABASE_SERVICE_ROLE_KEY` must be set, otherwise document upload is switched off.
4. **First live test:** submit an application, upload a document, register and approve a partner, then send an
   application through the partner's link.
5. **Content still to confirm:** community figures (`src/data/communities.ts`) are indicative, non-resident
   countries 16 to 25 (`src/data/countries.ts`) are desk guidance, and the Arabic copy needs a native compliance review.
6. **Reviews:** embed the verified Google Business Profile reviews on `/reviews`. The site contains no invented
   testimonials.
