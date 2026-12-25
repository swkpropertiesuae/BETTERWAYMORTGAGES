# Lead pipeline, SEO/AEO/GEO and digital marketing setup

Kept current with the code. Last reviewed 7 December 2026.

## 1. Every form → Betterway OS

All website forms post through one client function, `sendLeadToOs()` in `src/lib/lead-client.ts`:

| Form | `formId` |
| --- | --- |
| Contact / calculator lead form (`LeadForm`) | `lead-form` |
| Consultation slot picker (`SlotPicker`) | `consultation-slot` |
| Priority Offers desk (popup) | `hot-offers-desk` |
| 6-step pre-approval wizard (`/get-started`) | `pre-approval-wizard` |
| Property & budget matchmaker | `property-matchmaker` |
| Careers expression of interest (`/careers`) | `careers-interest`: `source: "careers"`, topic `Careers application — <role>`, **not** counted as an ad conversion |
| Private rate request (`RateRequestCard` on `/rates`, bank pages, Arabic bank pages) | `rate-request` |
| Service booking (`/services`: valuation, conveyancing and transfer, life and home insurance) | `service-booking` |
| Online application | in the Betterway Hub, not on the website (see [PORTALS_AND_OS.md](PORTALS_AND_OS.md)) |
| Website live chat | separate routes, `/api/os/live-chat` and `/api/os/live-chat/poll` |

`POST /api/os/leads` validates and allow-lists the fields, signs them with `BW_INTAKE_HMAC_SECRET`
(`x-betterway-signature: sha256=…`) and forwards them to `BW_OS_INTERNAL_URL/api/v1/intake/leads`.

**What the OS now receives** (on top of name, phone, email, topic, residency, price, income, down payment):
`formId`, `eventId`, `goal`, `slot`, `partnerRef`, `reraOrn`, `reraBrn`, `agencyName`, `sourcePage`, `pageUrl`,
`pageTitle`, `locale`, `consent`, `country`, `userAgent`, and `attribution`:

```json
{
  "firstTouch": { "params": { "utm_source": "google", "utm_campaign": "dxb-fth", "gclid": "…" }, "landingPage": "/…", "referrer": "", "at": "…" },
  "lastTouch":  { "params": { … }, "landingPage": "/…", "referrer": "https://www.google.com/", "at": "…" },
  "fbp": "fb.1.…", "fbc": "fb.1.…"
}
```

Tracked parameters: `utm_source|medium|campaign|term|content|id`, `gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid`,
`ttclid`, `li_fat_id`, `sccid`, `agent`, `ref`. First touch is kept for 90 days.

> **OS side:** if the Betterway OS intake schema is strict (rejects unknown keys), allow the new fields above,
> or at least ignore unknown keys. Otherwise the website falls back to "not synced".

**Backup:** if the OS can't be reached, the same signed JSON goes to `BW_LEAD_FALLBACK_WEBHOOK_URL`, for example a
Zapier or Make catch hook that e-mails `info@betterwaymortgages.com` and adds a Google Sheet row. Set this before
launching paid campaigns so no lead is lost during OS downtime.

## 2. Conversion tracking

`trackLead()` runs once per successful submission and fires on every configured platform:

| Platform | Event | Env var(s) |
| --- | --- | --- |
| GA4 (via gtag + GTM dataLayer) | `generate_lead` (value 250 AED) | `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GTM_ID` |
| Google Ads (+ enhanced conversions) | `conversion` | `NEXT_PUBLIC_GOOGLE_ADS_ID`, `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` |
| Meta Pixel + Conversions API (deduplicated by `eventId`) | `Lead` | `NEXT_PUBLIC_META_PIXEL_ID`, `META_CAPI_ACCESS_TOKEN` |
| TikTok | `SubmitForm` | `NEXT_PUBLIC_TIKTOK_PIXEL_ID` |
| Snapchat (strong reach in the UAE/GCC) | `SIGN_UP` | `NEXT_PUBLIC_SNAP_PIXEL_ID` |
| LinkedIn Insight | conversion | `NEXT_PUBLIC_LINKEDIN_PARTNER_ID`, `NEXT_PUBLIC_LINKEDIN_LEAD_CONVERSION_ID` |
| Microsoft Ads UET | `submit_lead_form` | `NEXT_PUBLIC_BING_UET_ID` |
| Microsoft Clarity (heatmaps) | tag `lead` | `NEXT_PUBLIC_CLARITY_ID` |

Micro-conversions are captured site-wide by one click listener: `click_to_call` (tel:), `whatsapp_click` (wa.me),
`email_click` (mailto:). Calls and WhatsApp clicks also count as a Google Ads conversion when
`NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL` is set.

A pixel loads only when its ID is set. With no IDs set, nothing third-party loads beyond GTM and GA4.

**Consent Mode v2:** visitors in the EEA, UK and Switzerland start with storage denied. Everyone else, including the
UAE, starts with storage granted. If you target EU audiences, add a CMP (for example Cookiebot or CookieYes) through GTM
so it can send `gtag('consent','update', …)`.

### In GA4 / GTM
1. GA4 → Admin → Events → mark `generate_lead`, `click_to_call` and `whatsapp_click` as **key events**.
2. Register the custom dimensions `form_id`, `lead_topic` and `synced_to_os` (event scope).
3. Link GA4 ↔ Google Ads ↔ Search Console.

### Google Ads
Create two conversion actions: "Website lead" (primary) and "Call/WhatsApp click" (secondary). Put their labels in
the env vars above and turn on enhanced conversions for leads. Use auto-tagging. `gclid` also reaches the OS, which
lets you import offline conversions (mortgage approved or disbursed) later.

## 3. UTM convention

`utm_source` = google | meta | tiktok | snapchat | linkedin | bing | newsletter | partner
`utm_medium` = cpc | paid_social | email | referral | organic_social
`utm_campaign` = `<market>-<product>-<yyyymm>`, e.g. `dxb-firsttimebuyer-202612`, `uk-nonresident-202612`
Partner and agent links: approved partners share `/apply?ref=BWP-XXXXX` from their dashboard; the code is attached to
the case so referrals and payouts are tracked in Betterway OS. Older `?agent=<BRN>` links still reach the OS as
`attribution.*.params.agent`.

## 4. SEO / AEO / AIO / GEO: what's in place

- **Technical SEO:** per-page canonical and hreflang (6 locales), segmented XML sitemaps plus a sitemap index,
  `robots.txt`, Open Graph and Twitter cards, a web manifest, and static pre-rendering.
- **Structured data:** FinancialService + LocalBusiness + Organization (licence, address, opening hours, `hasMap`,
  `sameAs`, staff `Person` nodes, and info / contact / support `ContactPoint`s); WebSite + SearchAction; ContactPage;
  plus FAQ, BreadcrumbList, FinancialProduct, Article and Speakable on content pages.
- **AEO / AIO (answer and AI engines):** `llms.txt`, `llms-full.txt`, `/.well-known/ai-context.json` (now with contact
  details) and `/api/aeo-knowledge.json`. AI crawlers are explicitly allowed: GPTBot, OAI-SearchBot, ChatGPT-User,
  PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended, Applebot(-Extended), Amazonbot, DuckAssistBot,
  MistralAI-User, YouBot, cohere-ai, CCBot, Meta agents.
- **GEO (local):** `geo.region=AE-DU` and `geo.placename=Dubai` meta tags, a LocalBusiness with full address, `hasMap`
  and opening hours.
- **IndexNow (Bing, Yandex, Seznam, Naver):** automatic. The `Tell search engines` workflow sends the pages that
  changed after each release and each new EIBOR rate. The key is public by design and lives in `src/data/site.ts`. To
  send everything once: `node scripts/indexnow-submit.mjs --all`. Google takes no such notices; it reads the sitemaps.
- **Sitemap dates:** `src/lib/lastmod.ts`. Change a section's date only when its text, links or figures change.
- **Area prices, monthly:** ask Claude to fetch the area profiles from the Dubai Real Estate Data connector and run
  `node scripts/update-area-prices.mjs <folder>`. The licence asks for the credit line under every table.
- **Villa prices, monthly:** ask Claude to run `node scripts/update-villa-prices.mjs`. It reads the same open files; the
  projects behind each community are listed in `scripts/villa-sources.json`. Same credit rule.
- **Project prices, monthly:** ask Claude to run `node scripts/update-project-records.mjs`. It downloads the open files
  from `www.dubairealestatedata.com`, which the cloud environment must allow. Same credit rule.
- **Exchange rates, monthly:** run `node scripts/update-exchange-rates.mjs`. It reads `www.ecb.europa.eu`, which the cloud
  environment must allow; behind its proxy, start it with `NODE_USE_ENV_PROXY=1`.
- **Country rules, every six months:** open the links in `src/data/countries.ts` again and correct what changed.
- **Bank terms, every three months:** ask Claude to open the links in `src/data/bank-terms.ts` again, correct what changed
  and move `CHECKED`.
  The Arabic answers in `src/data/ar-bank-terms.ts` repeat the same figures, so change them together. Some banks refuse automated visits; open those in a browser and hand over the key facts statement.

### Off-site actions (business)
1. **Google Business Profile:** claim or verify "Betterway Mortgage Broker L.L.C" at the licensed office address,
   category "Mortgage broker". Add hours, phone, website and UTM link `?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
   Then embed the reviews widget on `/reviews`.
2. **Search Console + Bing Webmaster:** put the tokens in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and
   `NEXT_PUBLIC_BING_VERIFICATION`, then submit `https://betterwaymortgages.ae/sitemap.xml`.
3. **Meta Business Manager:** set the domain verification token in `NEXT_PUBLIC_FACEBOOK_DOMAIN_VERIFICATION`.
4. **E-mail (Google Workspace):** keep `info@`, `contact@` and `support@` as Workspace mailboxes or aliases. The
   domain's SPF record must include `_spf.google.com`; turn on DKIM in the Workspace admin console (it gives a
   `google._domainkey` TXT record to add in Cloudflare DNS); then add a DMARC record such as
   `_dmarc  TXT  "v=DMARC1; p=none; rua=mailto:info@betterwaymortgages.com"`, so replies to leads don't land in spam.
   Never change the MX records when working on the website.
5. **Citations / NAP consistency:** keep the same name, address and phone on Bayut, Property Finder, Dubizzle,
   LinkedIn, Yellow Pages UAE and Connect.ae.

## 5. E-mail addresses

| Address | Use | Shown |
| --- | --- | --- |
| info@betterwaymortgages.com | General enquiries | Footer (EN, RU, ZH, FR, ES and AR), contact page, schema, llms.txt |
| contact@betterwaymortgages.com | New mortgage cases, lead replies | Contact page, schema |
| support@betterwaymortgages.com | Existing clients and documents | Footer (all locales), contact page, schema |
