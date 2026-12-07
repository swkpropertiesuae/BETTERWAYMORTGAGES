# Betterway Mortgages — Growth & Security Plan

What is already in the site, what you must switch on outside the code, and what to do month by month.

---

## 1. Already built into the site

| Area | Where |
|---|---|
| Company facts (licence 1193921, city, phones, emails, socials) | `src/data/site.ts`, the single source of truth |
| Organization / FinancialService schema with licence, address, phones, leadership, `sameAs` socials | `src/lib/seo-schema.ts` |
| FAQ, Breadcrumb, Speakable schema on key pages | page files + `FaqList`, `Crumbs` |
| 6 languages with `hreflang` pairs (EN, AR, RU, ZH, FR, ES) | page `alternates` |
| Sitemaps split by section; `robots.txt` allows AI crawlers and blocks `/portal`, partner dashboards and all form and relay APIs | `src/app/sitemap*.xml`, `src/app/robots.txt` |
| `llms.txt`, `llms-full.txt`, `/.well-known/ai-context.json`, `/api/aeo-knowledge.json` for AI answer engines | `src/app/` |
| Search Console / Bing / Yandex ownership meta, read from env vars | `src/app/(en)/layout.tsx` |
| Security headers: HSTS preload, CSP (incl. `object-src 'none'`, `upgrade-insecure-requests`), frame and sniffing protection | `next.config.mjs` |
| Form and portal APIs: same-origin check, size limits, per-IP rate limit, input sanitising, honeypot, HMAC-signed forwarding to Betterway OS | `src/lib/api-guard.ts`, `src/lib/os-relay.ts`, `src/app/api/*` |
| Online application, client portal, partner portal, service bookings, private rate requests | [PORTALS_AND_OS.md](PORTALS_AND_OS.md) |
| Transparency pages: How we get paid, Data security (PDPL) in 6 languages | `/how-we-get-paid`, `/data-security` |

## 2. Switch on outside the code (one-time, ~2 hours)

Do these in order.

1. **Google Search Console** — add a *Domain* property for `betterwaymortgages.com`. Copy the HTML-tag token into the Worker build variable `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, verify. Submit `https://betterwaymortgages.com/sitemap.xml`.
2. **Bing Webmaster Tools** — import from Search Console (one click), or put the token in `NEXT_PUBLIC_BING_VERIFICATION`. Bing also feeds ChatGPT search and Copilot.
3. **Yandex Webmaster** (Russian-speaking buyers) — token in `NEXT_PUBLIC_YANDEX_VERIFICATION`.
4. **Google Business Profile** — category “Mortgage broker”, the office address exactly as on the trade licence, phone `+971 55 155 4680`, website, hours Mon–Sat 09:00–19:00. Upload the team photos. This drives the map pack for “mortgage broker near me”.
5. **Cloudflare security** (zone → Security):
   - Rate-limiting rule: URI path starts with `/api/`, 20 requests per 60 s per IP, action *Block*. The in-code limiter is per Worker instance; this rule is global.
   - Turn on **Bot Fight Mode**. Use **Under Attack mode** only during an attack.
6. **Worker secrets:** confirm `BW_INTAKE_HMAC_SECRET` and `BW_CMS_REVALIDATE_SECRET` are set on the `betterway-mortgages` Worker with the same values as Betterway OS, so the OS only accepts signed requests (see [deploy-cloudflare.md](deploy-cloudflare.md)).
7. **Google Analytics 4** — mark `generate_lead`, `whatsapp_click` and `phone_click` as key events; link GA4 to Search Console.
8. **Betterway OS CMS:** check that the top banner text matches the office location shown on the site.
9. **Social profiles** — same logo, same bio (“Licensed mortgage broker in Dubai. 24 banks, one adviser, no fee to you.”), same phone and website link on LinkedIn, Instagram, Facebook and TikTok. Consistent name, address and phone everywhere is a local-ranking signal.

## 3. Search strategy

### Keywords to own (high intent, searched steadily 2022–2026)

| Cluster | Examples | Page that should rank |
|---|---|---|
| Broker | mortgage broker Dubai, mortgage broker UAE, best mortgage broker Dubai | Home, About |
| Rates | Dubai mortgage rates, best mortgage rates UAE, EIBOR rate today | `/rates`, EIBOR tracker |
| Eligibility | how much mortgage can I get UAE, DBR calculator, minimum salary for mortgage UAE | Affordability, calculators |
| Profiles | mortgage for expats Dubai, non-resident mortgage Dubai, self-employed mortgage Dubai | `/mortgages/*` |
| Islamic | Islamic home finance UAE, Ijara mortgage Dubai | `/mortgages/islamic…` |
| Off-plan | off-plan mortgage Dubai, handover mortgage | `/handover/*` |
| Refinance | mortgage buyout UAE, refinance after fixed period | buyout pages |
| Costs | DLD fees Dubai, mortgage registration fee | DLD calculator |
| Visa | Golden Visa property mortgage | Golden Visa guide |

Rule: one page per question, the answer in the first two sentences, a table or calculator below, FAQ at the end.

### AEO / GEO (getting cited by ChatGPT, Gemini, Perplexity, Google AI Overviews)

- Keep `llms.txt` and the knowledge JSON current. They already list the licence, leadership and contact facts from `src/data/site.ts` and `src/data/team.ts`.
- Answer-first writing: every guide opens with a two-sentence answer that can be quoted on its own.
- Facts with sources: cite CBUAE and DLD rules by name, with dates. Answer engines prefer content they can verify.
- Get mentioned off-site: AI answers lean on third-party sources. Aim for listings on Bayut/Property Finder partner pages, developer partner pages, and two or three Dubai finance articles a quarter.
- Reviews: ask every completed client for a Google review mentioning the service (“mortgage broker”, “refinance”, “first home”). Review text feeds both the map pack and AI answers.

## 4. 90-day plan

| Weeks | Action | Suggested owner |
|---|---|---|
| 1 | Everything in section 2 | Marketing lead |
| 1–2 | Google Business Profile live, first 10 review requests | Managing director, advisers |
| 2–4 | One “answer page” per week from the keyword table, written by an adviser, edited for plain English | Senior adviser + marketing lead |
| 3–12 | Two LinkedIn posts a week from the directors (rate moves, case studies without client details) | Directors |
| 4–12 | Instagram/TikTok: one 30-second “mortgage myth” video a week, linking to the matching guide | Marketing lead |
| 6 | Search Console review: pages on page 2 for target keywords get a rewrite | Marketing lead |
| 8–12 | Partner pages with 3 developers and 5 agencies (BetterHub), each linking back; approve agents in Betterway OS | Partnerships lead |
| Monthly | Monthly EIBOR & market note, posted on site and LinkedIn | Senior adviser |

### Numbers to watch monthly

- Search Console: clicks and average position for the keyword table.
- GA4: leads by source (organic, WhatsApp, Google Business Profile, social).
- Google reviews: count and average.
- Lead-to-approval rate in Betterway OS.

## 5. Security checklist (quarterly)

- [ ] `npm audit` and update Next.js to the latest patch release.
- [ ] Review Cloudflare Security Events for blocked traffic on `/api/*`.
- [ ] Rotate `BW_INTAKE_HMAC_SECRET` and the CMS secret once a year, or immediately if a staff member with access leaves.
- [ ] Check that client documents are only accepted through the signed-in client portal, never by email or open forms, and that the `client-vault` bucket stays private.
- [ ] Review approved partner agents in Betterway OS and suspend any who have left their agency.
- [ ] Check [securityheaders.com](https://securityheaders.com) still grades the site A or better.
- [ ] Confirm two-factor login on Cloudflare, AWS, Supabase, GitHub, Google Workspace, Meta and LinkedIn admin accounts.
