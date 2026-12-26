# History

The newest change comes first. Add a line here in the same pull request as any change that alters behaviour, a route,
a variable or a deployment step.

## December 2026

- **Pages load cleanly for visitors who ask for less motion.** With "reduce motion" on, 56 of 70 page types gave React
  error 418 and were built a second time in the browser, in every language. The check now lives in
  `src/lib/use-reduced-motion.ts` and lint refuses the one from `motion/react`. Headlines show at once for these
  visitors (class `bw-enter`) instead of waiting for the script.
- **Arabic area, bank and calculator pages have their own text.** They used to repeat the same lines with a name swapped.
  Each of the 22 area pages now has prices, the cash and income a home takes, three points about that place and its own
  questions; the 24 bank pages answer in Arabic what the English ones answer, with the bank's fees on three loan sizes;
  the 8 calculators explain what they work out, with an example table. Six area pages are new: Dubai Marina, Downtown,
  Business Bay, Palm Jumeirah, JVC and Creek Harbour. A test fails if pages start to repeat each other again.
- **Villa communities show villa prices, in both languages.** 14 Dubai communities now show what villas and townhouses sold
  for, from the latest registered sales of the last 12 months (`src/data/villa-prices.json`, rebuilt with
  `scripts/update-villa-prices.mjs`).
- **Wrong price removed from The Valley.** The page showed a typical apartment at AED 1,042,046. Those sales were in
  another developer's project that the Land Department files under the same area. The page now shows The Valley's own
  townhouses and villas.
- **The panel beside a calculator's heading shows the calculator's own result.** It used to keep its own numbers, so the two
  disagreed as soon as a visitor moved a slider. Arabic calculators no longer show English words.
- **The site loads on networks that rewrite addresses.** Script files used to carry brackets from their folder names, such
  as `app/(en)/mortgages/[slug]/page`. Some office networks turn brackets into `%28` or back; Cloudflare then redirected
  to the first form without end and the visitor saw "Application error". `next.config.mjs` now gives the files plain names
  (`app/_en_/mortgages/-slug-/page`), and `scripts/check-links.mjs` fails if a bracket comes back. Addresses of pages did
  not change.
- **Mortgage pages answer with figures.** The 14 mortgage types, the 25 pages for buyers abroad, the `/mortgages` index and
  the 11 Arabic pages are rewritten in plain words. Each opens with a worked sum and has tables by price or by bank. The
  text is in `src/data/products.ts` and `src/data/ar.ts`, the sums and tables in `src/lib/mortgage-figures.ts`. Country
  pages show costs in the buyer's currency, the money and tax rules at home with a link to each official page
  (`src/data/countries.ts`), and our office hours on their clock (`src/lib/country-figures.ts`). A rule that could not be
  found on an official page is left out. Exchange rates come from the European Central Bank
  (`src/data/exchange-rates.json`, refreshed with `node scripts/update-exchange-rates.mjs`); currencies fixed to the
  dollar use their official rate, and the rest show US dollars.
- **Switching costs are complete.** The buyout calculator left out the trustee office (AED 4,200) and the valuation
  (AED 3,150). It now counts both, so break-even comes later: 12 months instead of 8 on the example in the tests.
- **Golden Visa wording corrected.** The Dubai Land Department's page mentions a bank letter showing AED 2 million paid on
  a mortgaged home, while its terms name no minimum. Pages, the calculator and the chat answer now say both and tell the
  buyer to ask first. The fees follow the department's list.
- **Bank pages show what each bank publishes.** 15 of the 24 bank pages now open with the bank's own terms: lowest
  income, loan size, age limits, buyers abroad, off-plan, fees worked out on an AED 1.5 million loan, early payments and
  insurance, each with a link to the document it came from. `/rates` puts 13 banks side by side; four two-bank
  pages say which bank fits whom, and six show one bank's answers because the other could not be read; the salary transfer, life cover and fixed-years guides carry a table by bank; the 25 country pages
  list the banks that lend abroad; the Arabic bank pages show the same figures. The terms sit in `src/data/bank-terms.ts`
  and the sums in `src/lib/bank-terms.ts`. Interest and profit rates are still never published, and a test guards that.
  Seven banks could not be read (their sites refuse automated visits or did not answer), so their pages show no figures
  and list what to ask instead. Citibank UAE lists no home loan, Amlak Finance is a finance company, and RAKislamic is
  RAKBANK's Islamic side; their pages say so. The panel count of 24 is unchanged.
- **Off-plan project pages show real prices.** 71 of the 80 project pages now open with the typical registered price, what
  is left at handover, the monthly payment and the income a bank looks for, then prices by building and size, the latest
  sales and whether homes were sold off-plan or finished. `/handover` ranks the projects by price, the 14 developer pages
  compare their own, and the guide is in plain words. The figures are the open project files of dubairealestatedata.com
  (CC BY 4.0, credit and a link to each record on every page), saved in `src/data/project-records.json` and rebuilt with
  `node scripts/update-project-records.mjs`; `scripts/project-sources.json` says which records belong to which page, and
  the sums are in `src/lib/project-records.ts`. A median is used only when it covers 20 sales or half of all sales. Nine
  pages have no figure: outside Dubai, no matching record, or fewer than five sales. Building progress is shown for the
  few projects in the open register; the Land Department's own download sits behind a robot check, which we respect.
  Ten projects stood under the wrong developer and moved, with redirects: Armani Beach (Arada), Town Square (Nshama),
  Jebel Ali Village (Nakheel), Ghaf Woods (Majid Al Futtaim), The Acres (Meraas), DAMAC Sun City (DAMAC), Nikki Beach
  (Aldar), One River Point (Ellington), Karl Lagerfeld Villas (Taraf), V1stara and Lum1nar (Object 1). Area pages now
  list the projects of their own community; "Dubai Marina" used to match every name with "Dubai" in it. The income shown
  beside a price, here and on the area pages, is never below AED 15,000 a month, where most banks start.
- **Area pages show real prices, and search engines hear about changes.** 31 Dubai places (29 pages) now open with the
  median registered apartment price, the cash needed, the monthly payment and the income a bank looks for, by bedroom
  where the records allow. `/areas/dubai` ranks them all. The figures are Dubai Land Department open data through
  dubairealestatedata.com (CC BY 4.0, credit shown on every page), saved in `src/data/area-prices.json` and rebuilt with
  `scripts/update-area-prices.mjs`; the sums are in `src/lib/area-costs.ts`. Communities without a fair match (villas,
  Abu Dhabi, the north) carry no price. Before, 63 area pages said nearly the same thing. No year-on-year change is
  shown: the mix of homes sold distorts it.
  The sitemaps gave every page the same date; each section now carries the day it last changed (`src/lib/lastmod.ts`,
  edit a line there when a section changes). The new `Tell search engines` workflow sends changed pages to Bing, Yandex,
  Seznam and Naver after each release and each new EIBOR rate; the IndexNow key is now in `src/data/site.ts` and the
  `INDEXNOW_KEY` variable is gone. Also: 48 Arabic pages have their own description, "Related guides" links every guide
  instead of the same three, the Get started heading is sent with the page, and saving the same EIBOR rates twice no
  longer rewrites the file.
- **The EIBOR job works, and the saved rate is current again.** `Refresh EIBOR snapshot` had failed on every run. A test
  run showed that CBUAE answers the live site with the same bot check, so visitors were seeing the 6 November fixing,
  with its date. We do not work around the check. The job now reads the official yearly workbook that CBUAE offers for
  download on its rates page and updates each month (all 229 days of 2026 match the daily figures). It warns when the
  saved fixing is over 7 days old and turns red only past 40. The saved fixings now run to 24 December. The rates page
  is no longer tried for daily figures, because it carries none, which also spares a 1 MB download on each failed read.
  The offers pop-up no longer says "Live" beside a saved number. Code in `src/lib/eibor.ts` and
  `scripts/eibor-workbook.ts`.
- **One look: the hero stands still and the headers show our people.** The home hero had five photographs that changed every
  8.5 seconds and four rotating headlines; it now has one photograph (Downtown at dusk) and one headline in every
  language. The slideshow controls, the lens flare and the moving film grain are gone. Inner pages no longer load the
  same 1.3 MB night photograph behind the heading, on phones too; they have a plain navy ground. About us shows the two
  directors instead of a villa, Our team shows all eight people instead of a skyline, Contact lists who you will speak
  to. The team section no longer shows the directors in two sets of cards. The line "CBUAE & DLD statutory framework" under the lead
  text is gone, because it read like an endorsement. Headings and header cards on Reviews, Calculators, Contact, Our team,
  Guides, Insights, Downloads and the Hub page are in plain words. In the calculators card, the bar now adds up to the
  percentage above it. `src/lib/page-headers.test.ts` holds this.
- **No promise about the rate.** The home hero said we get you "the branch rate or better, in writing". It now says we
  compare the banks' written offers on total cost, not just the headline rate, in all six languages. The closing call in
  Arabic, Russian, Chinese, French and Spanish asked "ready to beat your bank's offer?"; it now asks about comparing the
  banks, as the English page does. The bank sets the rate. `src/lib/home-page.test.ts` fails if either claim returns.
- **The home page has seven sections.** In every language: the promise with the lender logos under it, why Betterway, who
  we help, how it works, client reviews, for agents, and questions with the closing call. Before, it had sixteen blocks.
  Gone from the page: the bank figures, developer logos, "what a broker does", broker against bank, the buying-costs table,
  the second calculator, the tools carousel, the BetterHub and BetterCore cards and the six checks. Those topics live on
  `/why-betterway-vs-direct-bank`, `/how-we-get-paid`, `/calculators` and `/hub`. The agents section repeats four promises
  of the Agent Protection Pledge on `/partners`. The bank trademark note is now printed in all six languages. The Arabic
  home keeps every link to its Arabic pages, as one compact index under the questions; `/ar#mortgages`, `/ar#rates`,
  `/ar#calculators` and `/ar#areas` still work. The unused texts, components and logos are deleted.
  `src/lib/home-page.test.ts` fails if an eighth section appears.
- **One answer to the same question.** Opening hours come from `OFFICE_HOURS` in `src/data/site.ts` everywhere: the footer
  and trust pages said 09:00–19:00 in all six languages, while the schema and Google say 09:25–18:30. Every example uses
  `ILLUSTRATIVE_RATE` (4.25%) from `src/lib/math.ts`; the application wizard and one calculator still used 4.19%. The cash
  for the same AED 2M flat was AED 550,220 in one place and AED 534,220 in another; it is AED 534,220, without a bank
  fee. Two review excerpts named advisers who are not on the team page; the name is now `[my adviser]`. Pages no longer
  claim underwriters of their own, because the bank underwrites. The same test holds the hours, the rate, the cash
  figure and the wording. The address `/our-underwriters` is unchanged.
- **Every platform link opens the Betterway Hub.** BetterCore in the menu, the footer (six languages) and the home page
  opens `https://hub.betterwaymortgages.ae` for now instead of `/edge`, and the sign-in button on `/edge` no longer opens
  Betterway OS. `llms.txt` and `/api/aeo-knowledge.json` name the Hub too. The unused OS and portal sign-in addresses are
  gone from `src/data/site.ts`, and `/api/os/leads` no longer returns `osPortalUrl`. Leads and live chat still go to
  Betterway OS through the website's own server.
- **Team change.** A Senior Advisor with 20+ years in mortgages and real estate joins the team page, third after the
  Executive Director; one Advisor's profile and photos are removed. The team is still eight people.
- **A share picture for every section.** A link pasted in WhatsApp, Facebook, LinkedIn or X shows a card for its section
  (12 in English, one each for Arabic, Russian, Chinese, French and Spanish), chosen from the first part of the path by
  `ogImage()` in `src/lib/seo-meta.ts`. Before, nearly every page used `og.png`, which printed the old `.com` address,
  and X showed the home page title on most pages. The files in `public/og`, and the cards the Betterway Hub uses, are
  rendered by `scripts/media/og-cards.mjs`.
- **Apply and Sign in open the Betterway Hub.** Every Apply and Sign-in button now opens
  `https://hub.betterwaymortgages.ae`, with a Sign in button in the header of every page. `/apply` and
  `/partners/register` explain the steps and lead there. The website's own application form, client and partner
  dashboards and their relays (`/api/apply`, `/api/portal/*`, `/api/partner/*`) are gone; their old addresses redirect
  to the Hub, with `ref` and `invite` codes. A partner's code is also added when the visitor applies on a later visit.
- **Live chat shows the team's answers.** Answers written under Enquiries in Betterway OS appear in the chat within
  seconds, and as a number on the closed button. Before, the chat showed only an automatic text. A message that did not
  arrive says so and can be sent again. Chat texts are in plain words in all six languages.

- **EIBOR snapshot can be updated by hand.** The daily `Refresh EIBOR snapshot` workflow had failed on every run since
  it was added, so the site still showed the 6 November fixing. CBUAE sits behind Cloudflare and answers automated
  requests with a bot check; the job now says so (naming each URL) instead of "data format changed", and turns red only
  once the saved fixing is more than 7 days old. Run workflow now takes one day's rates from the CBUAE page (fixing
  date, overnight, 1, 3 and 6 months, 1 year; value date optional), checks them and commits the snapshot, which
  redeploys the site. Entering a saved date again corrects it. Code in `src/lib/eibor.ts` and `scripts/update-eibor.ts`.
- **One visual system on every page.** Cards, calculators, tables and info boxes (`.card`, `.bw-surface`,
  `.bw-callout`, `.bw-swiss-card`, `.bw-beam-box`, `.homy-contact-form-box`) are visible paper surfaces again: they had
  been made transparent while keeping their padding, so content sat 24px off the heading rail on inner pages and the
  client and partner sign-in forms showed navy labels and a navy button on the dark masthead. Surfaces, link tiles and
  cards share one radius (18px), hairline and resting shadow; only linked cards lift on hover. The warm paper palette
  is brighter and has one alternate band (the yellow "sand" band is gone); cool grey borders and fills that leaked in
  from the old stone palette are warm, and gold text on navy is one champagne (`#F3D27A`). The Arabic header now turns
  transparent over the hero like the English one, and Arabic inner pages use the same masthead with paper ears
  (`src/components/HeaderScrollState.tsx`). Phones: no paper strip under the footer, cost-table amounts stay on one
  line, and text fields are 16px on touch screens so iOS does not zoom on focus. Form fields show a stronger focus
  ring. Tokens and rules in [BRAND_SYSTEM.md](BRAND_SYSTEM.md).
- **Partner dashboard no longer crashes after sign-in.** `/partners/dashboard` read `partner.code`, `partner.agencyName`
  and `partner.payouts`, but Betterway OS returns `partnerCode`, `companyName` and a top-level `payouts` list, so the page
  threw a client-side exception. `src/lib/partner-me.ts` now maps the OS response (payout statuses Draft and Pending
  Dual-Owner Approval show as Pending; cancelled payouts are hidden), with tests.
- **Partner pages link to the Partner Hub.** `/partners/login` and the partner menu now link to
  `https://hub.betterwaymortgages.ae` (`SITE.hubUrl`), where partners get the marketing studio and mortgage tools.
  Website sign-in, sign-out and referrals still relay to the OS as before.
- **One partner application, RERA card optional.** `/partners/register` no longer asks applicants to choose between
  agent and affiliate. Everyone fills in one form; the RERA broker number (BRN) is optional. With a BRN the form sends
  `partnerType: 'agent'` and the agency name becomes required; without one it sends `partnerType: 'affiliate'` and
  asks how the applicant meets buyers plus the introduce-only declaration. The optional ORN field is gone. The For
  Agents menu has one "Become a Partner" link, `/partners` shows one partner programme card, and the old
  `?type=affiliate` links open the same form.

- **No partner percentages on the website.** The Agent Protection Pledge on `/partners` now promises "an attractive
  share of our bank-paid fee" instead of a number; each partner's share is set in their written agreement and in
  their Betterway OS plan. A compliance test fails if a partner share percentage is published again.

- **Affiliate partners (no RERA card).** `/partners/register` now asks whether the applicant is a RERA agent or agency
  or an affiliate: someone who introduces buyers without a RERA card (financial advisers, accountants, HR and
  relocation teams, property services, past clients). Affiliates give name, optional company, email, mobile, how
  they meet buyers and a password, accept the affiliate agreement terms and declare that they do not work for a UAE
  bank or finance company and will introduce only, never advise or broker. `/partners/register?type=affiliate` opens
  the affiliate form. The form sends `partnerType` (`agent` or `affiliate`), plus `introducerSource` and
  `affiliateDeclaration` for affiliates; Betterway OS must accept these before this ships (see
  `docs/PORTALS_AND_OS.md`). `/partners` gains a "Two ways to partner" section with direct apply links, the For
  Agents menu links to the affiliate form, and the commercial terms page covers affiliates' payment documents.
  A partner's refer-and-earn link (`/partners/register?invite=CODE`) shows who invited the applicant and sends the
  code as `invitedBy`, so Betterway OS can credit the inviting partner.

- **Site audit fixes: one domain, one listing, phone-first UX.**
  - *Old `.com` URLs:* Cloudflare already sends `betterwaymortgages.com` to the same path on `.ae`, where the old
    paths 404'd. `LEGACY_REDIRECTS` in `next.config.mjs` now sends `/calculator`, `/about`, `/contact-us`, `/blog/…`
    and 30-odd others to the pages that replaced them; `src/lib/legacy-redirects.test.ts` checks every target exists
    and no live page is shadowed.
  - *Name, address, phone, age:* the footer (English and Arabic), schema and `llms.txt` show one business number;
    advisers' direct lines stay on their own profiles and the contact page. The second organisation schema node in
    `ui.tsx` (different hours, no address) is removed. `LICENSED_SINCE` (from the DET licence) is the only company-age
    statement; "15+ years" is now always the leadership's banking experience, never the firm's. The home experience
    band is rewritten in all six languages to say so.
  - *Positioning:* the hero line and a new lead "why" item (six languages) promise one adviser from first call to keys,
    against call-centre handoffs and automated declines, and name the complex files the firm is built for. The
    self-employed and non-resident pages gain a "why a person, not a portal" section.
  - *Phones:* a thumb-zone bar (WhatsApp, calculator, call) on every page under 768px, hidden while a form field has
    focus; the concierge launcher and resume toast sit above it. Calculators keep the headline result pinned under
    the header while the inputs scroll, and offer one-tap presets (price, loan, salary, deposit, tenure).
  - *Contact form:* three steps (what you need, residency and price band, then name and mobile) instead of seven
    fields at once; customer-facing text no longer mentions the back-office system.
  - *Speed:* hero source sets stop at 2048px, so a Retina laptop loads about 0.3 MB per frame instead of 1.4 MB.
  - *Docs:* the growth plan gains the off-site NAP checklist (LinkedIn, 2GIS, old `.com` hostnames, directories) and a
    review routine, and its Google hours and call event now match the site.
- **Office address and Google Business Profile.** The address is now Gulf Tower, Oud Metha, Dubai, matching the
  Google Business Profile. `GOOGLE_PROFILE_URL` is in `sameAs` and `hasMap`, and the contact page and footer link to
  the profile; `GOOGLE_REVIEWS_URL` points to the same profile.
- **Page-scan polish.** Bank-logo marquee and team photos load lazily; rate-table logos have a width and height;
  the About title no longer repeats the brand; the Islamic home finance summary reaches answer-box length.
- **Islamic finance by emirate and fuller advisory pages.** The Islamic home finance page gains sections for Dubai,
  Abu Dhabi and the northern emirates, and it shares an Islamic-vs-conventional FAQ (`src/data/islamic-conventional.ts`)
  with the comparison guide, answering the question AI assistants were answering with other brokers. Each advisory
  page gains two FAQs, taking them from about 195 to about 400 words.
- **Per-page Open Graph and hreflang.** Every page now sets its own `og:url`, title, description and image
  (`pageOg()`), so shared links no longer preview the home page. `hreflang()` makes every language version list
  itself, its counterparts and an English `x-default`; English calculators, communities and products link to their
  Arabic versions only where one exists.
- **SEO clean-up and marketing plan.** `src/middleware.ts` sends `http://` and `www.` to `https://` on the bare
  domain with a 301. Every title and meta description goes through `fitTitle()` / `fitDescription()`
  (`src/lib/seo-meta.ts`), so none runs past 60 or 160 characters. FAQ questions render as `<h3>`; the broker-vs-bank,
  About, Specialists and Reviews pages gain summaries, tables and FAQs; images below the fold load lazily. Plan in
  `docs/DIGITAL_MARKETING_PLAN.md`.
- **Black house in the logo.** The house inside the logo mark is black (#060E19) in every variant, on dark and
  light backgrounds alike, matching the master artwork.
- **White house in the logo, five golden-hour hero frames.** The house inside the logo mark is white in every variant
  (it read as a dark hole on dark backgrounds). The home hero gains three Pexels frames: Dubai Marina at golden hour,
  a Burj Khalifa sunset silhouette and the Downtown skyline reflected at sunset. Hero source sets now follow each
  photo's own widths in the registry.
- **Crisp vector logo and a golden-hour hero.** Every logo, icon and favicon in `public/brand` and `public/` is
  rebuilt as a true vector traced from the master artwork, with sharp PNG, WebP and ICO renders up to 4K; the build
  scripts live in `scripts/media/logo-vector`. File names are unchanged. The home hero drops its three night frames
  (still in the photo registry, marked not in use) and the navy scrim for golden-hour Burj Khalifa and Marina frames
  with a warm/teal grade, an amber light streak, film grain, a vignette and a focus-in on the headline. The effects
  stop for reduced motion; inner-page headers are unchanged.
- **Home hero, second pass.** The eyebrow now states the rate promise ("Same rate as the branch. Or better. In
  writing."). "Help me find a property" is replaced by a WhatsApp button (tracked as `whatsapp_click`). The bottom
  caption shows real recent approvals from `src/data/recent-approvals.ts` (bank, community, days) and falls back to
  the landmark name while that list is empty. The bank logo strip moves directly under the hero. The offer desk now
  opens `/get-started` with residency, price, down payment, tenure and rate filled in. `HeroJourneyTimeline` and
  `src/data/home-journey.ts` are deleted.
- **Offer desk in the home hero.** The journey timeline card is replaced by `HeroOfferDesk`: pick UAE resident,
  UAE national or non-resident and a price, and it applies the CBUAE first-home LTV caps to show an illustrative
  monthly payment (4.25% over 25 years, the calculator default) and itemised cash to close, next to the latest 3M
  EIBOR fixing from `/api/market/eibor`. The hero also gains a verbatim Google review line and a proof rail
  (AED 0 fee, 24 banks, Islamic and conventional, DET licence).
- **Journey timeline in the home hero.** The hero's step widget is replaced by a milestone timeline
  (`HeroJourneyTimeline`): five journey steps on a rail with a sliding brass pill, ribbon and marker, and a card with a
  photo, the step's copy and a link to its page. It autoplays, pauses on hover or focus, supports arrow keys, mirrors
  for Arabic and respects reduced motion.
- **Lint in CI.** ESLint (Next.js rules) checks `src` and `scripts` with `npm run lint`, now part of CI; the EIBOR
  alert link uses Next.js `Link`.
- **betterwaymortgages.ae is the main address.** The site is served on `betterwaymortgages.ae` and also accepts
  `betterwaymortgages.com`. Canonical links, the sitemap and structured data use `NEXT_PUBLIC_SITE_URL`
  (default `https://betterwaymortgages.ae`); forms accept posts from both domains. Email addresses stay on `.com`.
- **Betterway OS moves to AWS behind Cloudflare.** Every call to the OS (applications, portals, leads, live chat,
  CMS feed) now sends `BW_CLOUDFLARE_EDGE_SECRET`, which the OS requires. The default OS address is
  `https://os.betterwaymortgages.com`. `wrangler.jsonc` finds the D1 tag cache by name instead of a fixed ID, so a
  deploy into a new Cloudflare account creates it.
- **Team names stay on the site, out of the documents.** The team page, contact page, offers desk and structured data
  show each team member by name again, as before. Only the repository's documents (README, `docs/`, pull request
  template) leave names out; `src/lib/docs-hygiene.test.ts` checks those, using hashed name parts so the test itself
  names no one.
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
