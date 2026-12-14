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

1. **Google Search Console** — add a *Domain* property for `betterwaymortgages.ae`. Copy the HTML-tag token into the Worker build variable `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, verify. Submit `https://betterwaymortgages.ae/sitemap.xml`.
2. **Bing Webmaster Tools** — import from Search Console (one click), or put the token in `NEXT_PUBLIC_BING_VERIFICATION`. Bing also feeds ChatGPT search and Copilot.
3. **Yandex Webmaster** (Russian-speaking buyers) — token in `NEXT_PUBLIC_YANDEX_VERIFICATION`.
4. **Google Business Profile** — category “Mortgage broker”, the office address exactly as on the trade licence, phone `+971 55 155 4680`, website `https://betterwaymortgages.ae`, hours Mon–Sat 09:25–18:30 (the same as `SITE.hours` and the schema). Upload the team photos. This drives the map pack for “mortgage broker near me”.
5. **Cloudflare security** (zone → Security):
   - Rate-limiting rule: URI path starts with `/api/`, 20 requests per 60 s per IP, action *Block*. The in-code limiter is per Worker instance; this rule is global.
   - Turn on **Bot Fight Mode**. Use **Under Attack mode** only during an attack.
6. **Worker secrets:** confirm `BW_INTAKE_HMAC_SECRET` and `BW_CMS_REVALIDATE_SECRET` are set on the `betterway-mortgages` Worker with the same values as Betterway OS, so the OS only accepts signed requests (see [deploy-cloudflare.md](deploy-cloudflare.md)).
7. **Google Analytics 4** — mark `generate_lead`, `whatsapp_click` and `click_to_call` as key events (the mobile action bar also sends `mobile_bar_calculator_click`); link GA4 to Search Console.
8. **Betterway OS CMS:** check that the top banner text matches the office location shown on the site.
9. **Social profiles** — same logo, same bio (“Licensed mortgage broker in Dubai. 24 banks, one adviser, no fee to you.”), same phone and website link on LinkedIn, Instagram, Facebook and TikTok. Consistent name, address and phone everywhere is a local-ranking signal.

### One listing everywhere: name, address, phone, age

Public profiles still disagree, and Google weighs that against the map listing. The site now states one version
(`src/data/site.ts`); copy it exactly, character for character, onto every profile below.

| Field | The one version |
|---|---|
| Name | Betterway Mortgages (legal name Betterway Mortgage Broker L.L.C) |
| Address | Gulf Tower, Oud Metha, Dubai, UAE (add the floor and office number everywhere, or nowhere) |
| Phone | +971 55 155 4680, the only business number. Advisers' direct lines stay on their personal profiles |
| Website | https://betterwaymortgages.ae |
| Age | "Licensed mortgage broker in Dubai since 2023" (the DET licence date). Years of experience belong to people ("our Executive Director has 15+ years in banking"), never to the firm: no "since 2018", "8+ years" or "10+ years" for the company |

Where the old details still show, and what to change:

1. **LinkedIn company page:** the address still shows Latifa Tower. Change it to the address above, and the founded year to 2023.
2. **2GIS:** the listing says Gulf Towers. Use the exact spelling that is on the Google Business Profile and the trade licence (one form, "Gulf Tower" or "Gulf Towers", everywhere), and the phone above.
3. **Old betterwaymortgages.com pages in search results** (The Onyx Tower address, a separate calculator page, template text): that site no longer serves; Cloudflare sends every `.com` URL to the same path on `.ae`, and the site redirects the old paths (`/calculator`, `/about`, `/contact-us`, `/blog/…`) to their new pages (`LEGACY_REDIRECTS` in `next.config.mjs`). In Search Console, add a property for `betterwaymortgages.com` and use **Change of address** to `betterwaymortgages.ae` so Google moves the old rankings and drops the stale snippets faster.
4. **Leftover `.com` hostnames:** DNS still points `admin.`, `cpanel.`, `whm.`, `webmail.` and `webdisk.betterwaymortgages.com` at the old hosting. If the old WordPress site still answers on any of them, it is a second copy of the business with the old address. Delete those records once the old hosting is no longer needed (keep the email records).
5. **Directories and aggregators** (Bayut, Property Finder, Yellow Pages, Connect.ae and the like): search for "Betterway Mortgages" and correct each listing to the table above.

### Google reviews: get to 100+

About 45 reviews at 4.9 is strong, but volume decides the map pack against aggregators. Ask every client at the two moments they are happiest: the day the Final Offer Letter arrives and the day of transfer. Send the Google Business Profile's "Ask for reviews" short link by WhatsApp from the adviser who handled the case, with one line asking them to mention the bank and the area (for example "non-resident, Emaar Beachfront, ADCB"); those words help the listing rank for the niche searches. Reply to every review within two days. Never offer anything in exchange for a review, and never add reviews to the site that are not on Google.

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
