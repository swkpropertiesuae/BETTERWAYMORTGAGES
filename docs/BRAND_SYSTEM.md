# Betterway Mortgages: brand system

One page. If something is not covered here, choose the quieter option.

## Identity

- Legal name: Betterway Mortgage Broker L.L.C
- Trading name: Betterway Mortgages
- Licence: Dubai DET licence no. 1193921 (DUL CC5804), activity “Mortgage Broker”
- Location shown on the site: Dubai, UAE (`ADDRESS` in `src/data/site.ts`)
- General: info@betterwaymortgages.com · New cases: contact@betterwaymortgages.com · Existing clients: support@betterwaymortgages.com
- The site names no staff member. Team members appear by role ("Founder & Managing Director", "Mortgage Advisor"), with portraits in `public/staff/` named by role, and are reached through contact@betterwaymortgages.com.

Source of truth in code: `src/data/site.ts` (`SITE`, `LICENCE`, `ADDRESS`, `SOCIALS`) and `src/data/team.ts`.

## Logo

![Corporate brand identity board](brand-identity-board.png)


- Files: `public/brand/` (horizontal for headers, stacked for square spaces, icon for avatars).
- Dark backgrounds: `logo-horizontal-dark`. Light backgrounds: `logo-horizontal-light`.
- Clear space on every side: at least the height of the “b” icon.
- Never recolour, stretch, add shadows, or put the logo on a busy photo.

## Colour

| Role | Hex | Use |
|---|---|---|
| Midnight Navy | `#070E1A` | Text, dark sections, primary buttons |
| Emerald | `#0E6954` | Links, accents, success states |
| Champagne Gold | `#D7B158` | Thin lines and small highlights only, never large fills |
| Stone | `#F7F8FA` | Alternate section background |
| White | `#FFFFFF` | Default background |

Rule of thumb: 80% white and stone, 15% navy, 5% emerald and gold.

## Typography

- One family: **Inter** for everything, including numbers (tabular figures).
- Arabic: **IBM Plex Sans Arabic**.
- **Instrument Serif** italic is allowed for one or two words in a headline, never for body text.
- Headlines in sentence case. No ALL CAPS except small labels.

## Photography

- Real people, real Dubai, natural light. Team portraits from the same studio setup (`public/staff/`).
- No stock handshakes, no people pointing at laptops, no AI-generated faces.
- Serve images as AVIF with WebP fallback at two widths (around 1000px and 2000px). Nothing above 300 KB.
- **One photograph, one place.** Every site photo is listed in `src/data/images.ts` with the single place it is used. Components take the photo from there, never from a typed path. `src/lib/images.test.ts` fails the build if a photo appears in two places or skips the registry.
- Current assignments: home hero (Downtown, Marina, Palm), About (villa), home “Why Betterway” (conference room), Concierge (penthouse living room), Our underwriters (Downtown at night), home “How it works” band (Marina towers, 8.6K original), inner-page masthead (Downtown by day). Each entry in `src/data/images.ts` records its source.
- Stock comes from Pexels (free for commercial use, no attribution required). Keep the original in the registry's `source` note so the licence can be traced.

## Motion

- Content fades in once on scroll. That is the only default animation.
- No looping background effects, no parallax, no shaking or glowing buttons.
- Everything respects `prefers-reduced-motion`.

## Voice

We sound like a senior banker who is on your side: calm, specific, plain.

| Do | Don’t |
|---|---|
| “The bank pays us. You don’t.” | “Unlock exclusive zero-fee mortgage solutions!” |
| “Your fixed rate ends in year three. Here is what it reverts to.” | “Seamless, end-to-end, best-in-class journey.” |
| Name the bank fee, the percentage, the date. | Superlatives we cannot prove (“best”, “#1”, “guaranteed”). |

Never publish rates, volumes or approval odds we cannot back up in writing.

## Social profiles

- LinkedIn: https://ae.linkedin.com/company/betterway-mortgages
- Instagram: https://www.instagram.com/betterwaymortgage_/
- Facebook: https://www.facebook.com/betterwaymortgage/
- TikTok: https://www.tiktok.com/@betterway_mortgage

Same logo, same profile photo and the same one-line bio on every channel:
“Licensed mortgage broker in Dubai. 24 banks, one adviser, no fee to you.”
