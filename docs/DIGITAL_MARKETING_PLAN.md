# Digital marketing plan: search, paid, social, AI answers

Started 9 December 2026. Tracking and lead plumbing are in [DIGITAL_MARKETING_SETUP.md](DIGITAL_MARKETING_SETUP.md); this file is the plan of what to run and how to measure it.

## 0. Where we stand (first scan, 9 Dec 2026)

SEO Rank Fixer scanned the home page and 4 inner pages of betterwaymortgages.ae: **63/100** (SEO 71, AEO 87, GEO 97).
Third-party ranking data has **no Google rankings recorded for the site yet**. In practice we are starting from zero in organic search.

Already good: HTTPS, sitemap index (6 sitemaps), llms.txt, every major AI crawler allowed, valid FinancialService, LocalBusiness, FAQPage and Organization schema, alt text on all images, no broken links.

Fixed in this change:
- `http://` answered 200 → now 301 to `https://` (`src/middleware.ts`).
- `www.` answered 200 → now 301 to the bare domain (same file). The same cleanup runs on `.com`.
- Titles over 60 characters: the template suffix is now `| Betterway Mortgages`; the home and specialists titles are shortened.

Fixed on 10 Dec 2026 (second pass, all 433 built pages):
- `src/lib/seo-meta.ts`: `fitTitle()` and `fitDescription()` wrap every page's metadata. Titles over 60 went from 410 to 0, descriptions over 160 from 154 to 0.
  Page headings keep their full wording; `SHORT_TITLES` holds hand-written short titles for the few that can't be trimmed automatically.
- FAQ questions are now real `<h3>` headings (site-wide `FaqList`), so answer engines can read them as questions.
- `/why-betterway-vs-direct-bank`: from under 250 words to about 1,000, with a summary, a comparison table, "how to compare offers" and 5 FAQs.
- About, Specialists and Reviews: 40–60 word summaries at the top, FAQs, and a results table on Reviews. Specialists now carries the figures (15+ years, 24 banks, six desks).
- 28 images below the fold now load lazily.
- Third pass (after the first full crawl): `og:url` now matches the canonical address on every page (was the home page on 81 pages), Open Graph image and type are set everywhere, and hreflang is self-referencing, reciprocal and has an `x-default` on all 136 multilingual pages.

Still open:
- **Street address:** `ADDRESS.street` in `src/data/site.ts` is empty, so the LocalBusiness schema has no `streetAddress`. Add the office address (and postcode/PO box), matching Google Business Profile exactly.
- Home page DOM size (about 1,600 elements since the seven-section rebuild) is large but not blocking. Revisit only if Core Web Vitals in Search Console flag it.

## 1. Search Console and Bing (owner action, about 10 minutes)

1. ✅ **Google Search Console** Domain property `sc-domain:betterwaymortgages.ae` created (10 Dec 2026).
   Add `betterwaymortgages.com` as well so you can see any leftover traffic there.
2. Submit `https://betterwaymortgages.ae/sitemap.xml`.
3. Link Search Console ↔ GA4 ↔ Google Ads (GA4 Admin → Product links).
4. **Connect SEO Rank Fixer to Search Console** (site already added, id `cac148d5-…`):
   https://seorankfixer.com/welcome/connect/google?from=ai&domain=betterwaymortgages.ae.
   That enables real clicks, index status per page and fixes ranked by the traffic they can win.
5. **Bing Webmaster Tools** → "Import from Google Search Console". IndexNow notices go out by themselves after each release.
   Bing also feeds ChatGPT search and Copilot.
6. **Google Business Profile** for the office (category "Mortgage broker"). Use the same name, address and phone as the LocalBusiness schema. Ask every disbursed client for a review.

## 2. Keywords to win (UAE, Google data)

| Keyword | Monthly searches (UAE) | Difficulty | Intent | Landing page |
| --- | --- | --- | --- | --- |
| mortgage broker dubai | 590 | 13 (easy) | Commercial | `/` |
| best mortgage broker dubai | n/a | n/a | Commercial | `/why-betterway-vs-direct-bank` |
| mortgage dubai | n/a | n/a | Commercial | `/rates` |

The main commercial term is **easy (KD 13)**, so a new site can reach page one with on-page work plus a few local citations.
Do **not** chase the high-volume "urgent cash loan / gold loan" ideas the tool suggests: they are personal-loan intent, and they would hurt lead quality and could raise compliance questions.

Topic clusters to build out (pages largely exist; the work is internal links, FAQs and freshness):
- **Rates**: EIBOR today, fixed vs variable, each bank's rate page (`/rates`, bank pages, `sitemap-banks.xml`).
- **Costs**: 4% DLD, cash to close, the AED 2M Golden Visa threshold (calculators).
- **Eligibility**: 50% DBR, LTV for expats vs nationals, self-employed, non-resident.
- **Off-plan and handover**: developer and project pages (`sitemap-handover.xml`): long-tail terms that are low-competition and high-intent.
- **Communities**: "mortgage for &lt;community>" (`sitemap-communities.xml`).
- **Arabic**: mirror the top 10 English money pages under `(ar)`. Arabic competition is thinner.

Publishing cadence: 2 insight posts a week, each answering one real client question in the first 60 words, with a table and the current figures (EIBOR, LTV caps, fees). Update the rates pages weekly. Freshness ranks.

## 3. AI answers (GEO / AEO)

SEO Rank Fixer has started a free AI visibility check: it asks ChatGPT and the others a customer question and records whether they name Betterway or a competitor. Results appear in the dashboard in a few minutes.
To be cited:
- Keep `llms.txt` / `llms-full.txt` current with rates and fees (already generated).
- Get listed where AI models read: Google Business Profile, Bing Places, Wikipedia-grade directories (Dubai Chamber), Reddit r/dubai answers from a named advisor, and comparison articles (Gulf News, Khaleej Times, The National: pitch an "EIBOR outlook 2027" data piece).
- One named, credentialed author per article (the specialists on `/our-underwriters`), with Person schema.

## 4. Paid media (budget split for a first 90 days)

Suggested starting budget AED 30k/month. Scale whatever brings **cost per qualified lead** under AED 400.

| Channel | Share | What to run | Landing page |
| --- | --- | --- | --- |
| Google Search | 45% | Exact and phrase match: mortgage broker dubai, home loan uae, mortgage calculator dubai, buyout / refinance, non-resident mortgage. Brand campaign on "betterway". Exclude: personal loan, cash loan, gold, car | `/`, `/rates`, calculators, `/get-started` |
| Meta (FB/IG) | 25% | Lead ads and site traffic aimed at expat professionals in Dubai, Abu Dhabi and Sharjah aged 27–55; creatives: "24 banks compete for you", rate-of-the-week reels | `/get-started` |
| Snapchat | 10% | UAE Nationals and young expats; vertical video, "85% LTV for Nationals" | `/get-started` |
| LinkedIn | 10% | Senior professionals and business owners (self-employed mortgages); partner channel for RERA agents | `/partners`, self-employed page |
| Microsoft Ads | 5% | Import the Google campaigns; cheaper clicks | same |
| Remarketing (Google + Meta) | 5% | Calculator users who did not submit | `/get-started` |

Rules: send every campaign to a page, never the home hero alone; set UTMs on every link (they already flow into the OS). Optimise Google toward the **offline conversion** (pre-approval issued) once there are about 30 a month.
Advertising financial products in the UAE: show the representative APR and fees, and follow CBUAE consumer-protection and Meta and Google financial-services policies. Have compliance approve the ad copy before launch.

## 5. Social and owned channels

- **Instagram / TikTok**: 3 reels a week. Rate of the week; a "cash to close on a 2M flat" breakdown; a myth vs fact. Use the brand palette (navy and brass) and Instrument Sans.
- **LinkedIn company page and founders' profiles**: 2 posts a week. Market data, client wins (anonymised), partner spotlights.
- **WhatsApp**: a click-to-WhatsApp CTA is already tracked. Set up a WhatsApp Business catalogue with the 4 core services and quick replies.
- **Email**: a monthly "EIBOR and rates" newsletter to leads who didn't convert (OS export), plus automated 7, 30 and 90 day nurture.
- **Partners**: RERA agents and developers through `/partners`. A monthly rate sheet PDF to agents generates repeat referrals.

## 6. 90-day calendar

| Weeks | Focus |
| --- | --- |
| 1–2 | Search Console, Bing and GBP live; connect SEO Rank Fixer; set env IDs for GA4, Ads and pixels; launch the brand and core Google Search campaigns |
| 3–4 | Fix the open on-page items above; publish 4 posts; launch Meta and Snapchat lead campaigns; collect the first 10 reviews |
| 5–8 | Arabic money pages; 2 PR pitches; remarketing; first creative A/B tests; weekly SEO Rank Fixer check |
| 9–12 | Cut channels over AED 600 per qualified lead; scale winners by 20% a week; turn on offline-conversion bidding; review AI visibility share |

## 7. KPIs (weekly in GA4 and the OS)

- Organic: Search Console impressions, clicks, average position for "mortgage broker dubai" (goal: top 10 by week 12).
- Leads: `generate_lead` by source and medium; qualified rate (OS); pre-approvals; disbursals.
- Cost: CPL and cost per pre-approval by channel.
- AI visibility: share of answers naming Betterway (SEO Rank Fixer `ai_answers`).
- Reviews: GBP count and rating.
