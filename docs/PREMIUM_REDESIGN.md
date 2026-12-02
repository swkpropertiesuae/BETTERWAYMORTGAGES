# Premium redesign (2 Dec 2026)

Brief: a corporate, premium presence in the class of Huspy and Holo. Take out the emerald-heavy,
generated-looking styling and the long educational content on the home page. The logo stays as it is.

## Palette

| Role | Name | Hex |
|---|---|---|
| Brand colour, primary buttons, headings | Harbour Navy | `#0E2238` |
| Dark bands, closing section | Deep Navy | `#0A1A2C` |
| Links, secondary emphasis | Navy 600 | `#1D3B5C` |
| Alternate section surface | Tint | `#F3F4F6` |
| Hairlines | Line | `#E2E5EA` |
| Secondary text | Slate | `#566275` |
| Single accent (from the logo's gold) | Brass | `#A97C35` / `#B8914F`, light `#E3CB9C` on navy |

Emerald and mint are retired from the UI. The logo is now the only green on the page.
`src/lib/theme-header.test.ts` fails if a retired emerald comes back into the global stylesheets.
WhatsApp keeps its own brand green.

## Type

Instrument Sans (variable, with a width axis) for display and body. Display sizes are set at about 94% width with
light negative tracking. Arabic keeps IBM Plex Sans Arabic, with no tracking and no width change.

## Home page

Six sections: hero (static headline, two actions, three facts, journey demo) → lender panel →
what we arrange → experience band → how it works → reviews → closing call to action.
The removed long-form sections (broker explainer, why-us, broker vs bank, profiles, five-stage process,
buying-costs table, calculator, tools carousel, partner platforms, six checks, FAQ) still have their
copy in `src/data/home-copy.ts`. Their subject matter is covered on the inner pages that the services list links to.
The home page no longer emits FAQPage JSON-LD, because no FAQ is visible on it.

Styles for the home page and header live in `src/app/premium.css` (`pm-` prefix).

## Second pass (2 Dec 2026)

- **Hero headline:** "Make UAE banks" with a rolling second line (`HeadlineRotator`). Phrases rise through a clipped line, with no blur or scaling. The first phrase stays static under reduced motion, and the heading's `aria-label` reads the full first sentence.
- **Brand glow:** `BrandBackdrop` (adapted from 21st.dev "Floating Gradient") is mounted once in each layout. Three large blurred gradient blobs (emerald 0.13, gold 0.16, navy 0.12 opacity) drift and breathe on 26–38s CSS loops behind every page. Light section surfaces are translucent so the glow reads the same everywhere, while cards stay near-solid white. The blobs are static under reduced motion and hidden in print.
- **Company standard block** at the end of `premium.css`: sentence case everywhere (no tracked ALL-CAPS), one button shape, one card surface, one focus ring, and a shared heading weight and width.
- **Closing CTAs:** `CtaBand` and `FlagshipCta` use the same navy `pm-close` as the home page. The animated green mesh is retired.
- **Localisation:** the experience band and hero facts exist in all six languages. The journey card's step text, notifications and frame labels have Arabic versions.
- **SEO and sharing:** new on-brand `og.png` / `og-hero.png`, home-specific Open Graph and Twitter tags, a slogan and languages in the Organization schema, and team experience in `llms.txt`.
- **Security:** `/.well-known/security.txt` (RFC 9116), extra hardening headers, and a CSP that adds each marketing pixel's hosts only when its ID env var is set (`src/lib/csp.test.ts`). The PostCSS inside Next.js is pinned to the patched release, so `npm audit` reports 0 vulnerabilities.

## Rules for new work

- No tracked-uppercase eyebrow tags above headings, and no gradient blobs beyond the site-wide brand glow.
- Use brass once per view at most.
- Numbered markers only for real sequences (the four steps).
