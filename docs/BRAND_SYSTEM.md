# Betterway Mortgages: brand system

One page. If something is not covered here, choose the quieter option.

## Identity

- Legal name: Betterway Mortgage Broker L.L.C
- Trading name: Betterway Mortgages
- Licence: Dubai DET licence no. 1193921 (DUL CC5804), activity “Mortgage Broker”
- Location shown on the site: Dubai, UAE (`ADDRESS` in `src/data/site.ts`)
- General: info@betterwaymortgages.com · New cases: contact@betterwaymortgages.com · Existing clients: support@betterwaymortgages.com
- Staff email: personal mailboxes on the company domain (listed in `src/data/team.ts`)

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
| Champagne on navy | `#F3D27A` | The one gold for text and figures on dark surfaces |
| Paper | `#F6F4EF` | Page canvas (warm, low-glare; never pure white) |
| Paper band | `#EEEBE4` | The one alternate section background |
| Surface | `#FFFEFC` | Cards, calculators, tables, form panels, link tiles |
| Well | `#F3F1EB` | Info boxes, table headers, segmented tracks inside a surface |
| Hairline | `#E4DFD5` | Every light border and divider |

Rule of thumb: 80% paper and surface, 15% navy, 5% emerald and gold. Greys stay warm: no cool stone or slate borders
on the paper canvas. Body text `#4A5568`, headings `#070E1A`.

## Surfaces

- A box that holds padded content is visible: surface fill, one hairline, 18px radius, a soft resting shadow
  (`--bw-radius-card`, `--bw-shadow-rest` in `src/app/brand.css`). Its edge lines up with the section heading above it.
- Only something you can click lifts on hover. Information cards stay still.
- Info boxes are a tinted well with a full hairline, never a coloured bar down one side.

## Typography

- Headings: **Bricolage Grotesque**. Body, interface and numbers: **Inter** (tabular figures for amounts).
- Arabic: **IBM Plex Sans Arabic**.
- **Instrument Serif** italic is allowed for one or two words in a headline, never for body text.
- Headlines in sentence case. No ALL CAPS except small labels.

## Photography

- Real people, real Dubai, natural light. Team portraits from the same studio setup (`public/staff/`).
- No stock handshakes, no people pointing at laptops, no AI-generated faces.
- Serve images as AVIF with WebP fallback at two widths (around 1000px and 2000px). Nothing above 300 KB.
- **One photograph, one place.** Every site photo is listed in `src/data/images.ts` with the single place it is used. Components take the photo from there, never from a typed path. `src/lib/images.test.ts` fails the build if a photo appears in two places or skips the registry.
- Current assignments: home hero (Downtown at dusk, the only photograph in it), home “Why Betterway” (conference room), Concierge (penthouse living room). The other entries are retired and kept for later. Each entry in `src/data/images.ts` records its source.
- **One look.** The home hero does not rotate: one photograph, one headline. Inner pages have no photograph behind the heading, only midnight navy with emerald and gold light.
- **Real people in the headers.** About us shows the directors, Our team shows everyone, Contact shows who you will speak to (`src/components/hero/TeamPortraits.tsx`). The photos come from `src/data/team.ts`, so a team change updates every page.
- Stock comes from Pexels (free for commercial use, no attribution required). Keep the original in the registry's `source` note so the licence can be traced.

## Motion

- Content fades in once on scroll. That is the only default animation.
- No looping background effects, no parallax, no shaking or glowing buttons.
- Everything respects `prefers-reduced-motion`. In a component, ask `useReducedMotion` from `src/lib/use-reduced-motion.ts`, and give a piece that starts hidden the class `bw-enter`.

## Voice

We sound like a senior banker who is on your side: calm, specific, plain.

| Do | Don’t |
|---|---|
| “The bank pays us. You don’t.” | “Unlock exclusive zero-fee mortgage solutions!” |
| “Your fixed rate ends in year three. Here is what it reverts to.” | “Seamless, end-to-end, best-in-class journey.” |
| “How much a bank can lend” | “CBUAE LTV Compass”, “KFS Radar”, “statutory framework” |
| Name the bank fee, the percentage, the date. | Superlatives we cannot prove (“best”, “#1”, “guaranteed”). |

Never publish rates, volumes or approval odds we cannot back up in writing.

## Social profiles

- LinkedIn: https://ae.linkedin.com/company/betterway-mortgages
- Instagram: https://www.instagram.com/betterwaymortgage_/
- Facebook: https://www.facebook.com/betterwaymortgage/
- TikTok: https://www.tiktok.com/@betterway_mortgage

Same logo, same profile photo and the same one-line bio on every channel:
“Licensed mortgage broker in Dubai. 24 banks, one adviser, no fee to you.”
