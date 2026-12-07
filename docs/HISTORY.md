# History

The newest change comes first. Add a line here in the same pull request as any change that alters behaviour, a route,
a variable or a deployment step.

## December 2026

- **No staff names on the website.** Team cards, the contact page, the offers desk, the About page, translations,
  the AI-crawler feeds and structured data show roles instead of names. Personal mailboxes and LinkedIn links were
  replaced by contact@betterwaymortgages.com and the company page, Person schema was removed, and portrait files were
  renamed by role. `src/lib/docs-hygiene.test.ts` now checks all code, public files and documents, using hashed name
  parts so the test itself names no one.
- **Documents brought up to date.** The README, deployment, portals, marketing, growth and brand documents describe
  the site as it runs now. Superseded design plans and refresh notes were folded into this file. A test keeps team
  names and personal paths out of GitHub documents.
- **Online applications and portals on the site** (pull request 41). `/apply` opens a case in Betterway OS and signs
  the client in. The client portal shows the case stage, document upload, messages and bank application status.
  Partner agents apply, are approved by the office, and see their referrals' stage and commission status only.
  `/services` books valuation, conveyancing and transfer, and insurance. Rates are no longer published; visitors
  request them. Requests go through a signed relay (`src/lib/os-relay.ts`).
- **Live EIBOR, calculator panels and a daily refresh** (pull request 40). The home hero shows the client journey.
  Each calculator has a matching EIBOR panel. A scheduled workflow refreshes the dated EIBOR snapshot on UAE business
  days. The site moved to Cloudflare Workers through OpenNext, deployed from `main` by Workers Builds.
- **Address shown on the site** is the city only (`Dubai, UAE`).

## November 2026

- **Institutional interface.** Midnight navy `#070E1A`, emerald `#0E6954` and champagne gold `#D7B158` replaced
  the earlier teal and brass palette (tokens in `src/app/globals.css`, rules in [BRAND_SYSTEM.md](BRAND_SYSTEM.md)).
  The header carries the horizontal gold lockup.
- **Master brand kit.** Gold serif logos, icons and favicons imported into `public/brand/` with
  `scripts/media/brand-kit-gold-serif.mjs`. Homepage rebuilt as numbered sections whose figures all come from the
  data files.
- **Six languages.** Russian, Chinese, French and Spanish joined English and Arabic, with `hreflang` pairs.
- **Lead pipeline.** Every form posts to Betterway OS through `/api/os/leads` with attribution and consent, plus a
  fallback webhook. Conversion tracking for GA4, Google Ads, Meta, TikTok, Snapchat, LinkedIn and Microsoft (see
  [DIGITAL_MARKETING_SETUP.md](DIGITAL_MARKETING_SETUP.md)).
- **Server runtime.** Static export was replaced by the Next.js server runtime so `/api/market/eibor` can read the
  CBUAE publication live. Marketing pages stay prerendered.
- **Content integrity.** Unsupported registration, fee, turnaround, approval and statistics claims were removed;
  `src/lib/compliance-integrity.test.ts` keeps them out. Rates, community figures and country guidance are labelled as
  planning information. Concept images are labelled as such; developer renders are credited in
  `public/projects/sources.json`.
- **Launch.** 360 blueprint URLs across products, calculators, rates, handover projects, communities, non-resident
  countries, guides and Arabic, with one shared mortgage maths library.
