# Applications, portals and Betterway OS

Clients and partner agents use the website; the office uses Betterway OS. The browser only ever talks to
`betterwaymortgages.ae`. The site's server relays each request to Betterway OS, so the OS address, the shared
secret and staff screens are never exposed.

```
Browser ──► betterwaymortgages.ae/api/{apply,portal,partner,os}   (Cloudflare Worker)
                 │  origin check · size limit · signed body · signed visitor IP · no caching
                 ▼
           Betterway OS /api/v1/{intake,portal,partner-portal}     (case, documents, partners)
```

## What each audience sees

| Page | Who | What |
|---|---|---|
| `/apply` | Clients | Four steps: about you, income and property, consents, and a password for the portal. A `?ref=BWP-XXXXX` partner link is kept for the visit and attached to the case. |
| `/portal/login`, `/portal/dashboard` | Clients | Case stage on a 10-step journey, document upload, messages with the advisor, each bank application's status. No rates, no staff notes. |
| `/partners/register` | Agents and affiliates | One application for every partner. The RERA broker number (BRN) is optional: with it the application is sent as a RERA agent (agency name required), without it as an affiliate (how they meet buyers and the introduce-only declaration). Old `?type=affiliate` links open the same form. `?invite=CODE` from a partner's refer-and-earn link is sent as `invitedBy`. The account stays pending until the office approves it. |
| `/partners/login`, `/partners/dashboard` | Approved agents | Their referral link, their referrals (client first name and case stage only) and commission status and amounts. No documents, income, bank or rate details. |
| `/services` | Everyone | Valuation booking, conveyancing and transfer, mortgage life insurance and home insurance. |
| `/rates`, `/rates/[bank]`, `/ar/rates/[bank]` | Everyone | Lender features and statutory rules; a "send me my rates" request replaces published rate tables. |

In Betterway OS the office sees each new application as a case at the eligibility stage, with a lead, the stored form
and the client's consents (AECB credit check, sharing with partner banks, privacy notice). Partner agents are
approved and their payouts recorded under **Partner agents**.

## Routes on the website

| Website route | Relays to Betterway OS | Notes |
|---|---|---|
| `POST /api/apply` | `/api/v1/intake/applications` | Body signed; honeypot field `website` |
| `GET /api/portal/me` | `/api/v1/portal/me` | |
| `POST /api/portal/auth`, `/api/portal/notes` | `/api/v1/portal/auth`, `/notes` | JSON, up to 16 KB |
| `POST /api/portal/documents/file` | `/api/v1/portal/documents/file` | Multipart, one file up to 10 MB |
| `GET /api/partner/me` | `/api/v1/partner-portal/me` | |
| `POST /api/partner/register` | `/api/v1/partner-portal/register` | Body signed. Sends `partnerType`: `agent` when a BRN is given (with `agencyName`, `reraBrn`) or `affiliate` (optional `agencyName` as company, `introducerSource`, `affiliateDeclaration: true`, no RERA numbers), plus optional `invitedBy` (inviting partner's code). The OS must accept affiliates without an agency name or RERA reference |
| `POST /api/partner/auth`, `/api/partner/referrals` | `/api/v1/partner-portal/auth`, `/referrals` | JSON, up to 8 KB |
| `POST /api/os/leads` | `/api/v1/intake/leads` | Every lead form, rate request and service booking |
| `POST /api/os/live-chat` | OS live chat | |

Any other path returns 404. All of these routes are excluded in `robots.txt`.

## Security

- **Shared secret:** `BW_INTAKE_HMAC_SECRET` must hold the same value on the website and on Betterway OS. The site
  signs request bodies (`x-betterway-signature: sha256=…`) and the visitor's IP address with a timestamp
  (`x-betterway-client-ip`, `x-betterway-relay-ts`, `x-betterway-relay-sig`, valid for five minutes). In production
  the OS refuses applications and partner sign-ups when no secret is set.
- **Origin edge secret:** `BW_CLOUDFLARE_EDGE_SECRET` must hold the same value on Cloudflare Transform Rules, the
  website Worker, and Betterway OS. The OS rejects requests that bypass the edge without `x-betterway-edge-secret`.
  This header is strictly stripped before any lead is sent to `BW_LEAD_FALLBACK_WEBHOOK_URL`.
- **CMS revalidation secret:** `BW_CMS_REVALIDATE_SECRET` authenticates on-demand cache revalidation webhooks from
  Betterway OS Website Studio back to the website.
- **Sessions:** the OS sets `bw_client_portal_session` and `bw_partner_session`. The relay forwards only these two
  cookies and drops every other `Set-Cookie`.
- **Abuse limits:** same-origin check, request size limits, honeypot on the application, and a rate limit in the OS
  (five applications per 15 minutes per IP address).
- **Documents:** checked for size, extension, type and file signature, then stored in the private Supabase bucket
  `client-vault`. Staff open them through short-lived signed links. Clients never see storage paths.
- **Errors:** OS server errors reach the browser as a plain 502 without internal detail. Nothing is cached.

## Settings

| Where | Name | Value |
|---|---|---|
| Website Worker, secret | `BW_INTAKE_HMAC_SECRET` | A long random string, for example from `openssl rand -hex 32`. Same value as the OS. |
| Website Worker, secret | `BW_CLOUDFLARE_EDGE_SECRET` | Shared origin edge secret (`x-betterway-edge-secret`). Same value as Betterway OS and Cloudflare Transform Rule. |
| Website Worker, secret | `BW_CMS_REVALIDATE_SECRET` | Shared webhook secret for Website Studio cache revalidation. Same value as Betterway OS. |
| Website Worker, secret | `BW_OS_INTERNAL_URL` | The live Betterway OS address |
| Website Worker, build variable | `NEXT_PUBLIC_OS_URL` | The live Betterway OS address (read at build time) |
| Betterway OS | `BW_INTAKE_HMAC_SECRET` | The same value as the website |
| Betterway OS | `BW_CLOUDFLARE_EDGE_SECRET` | The same value as the website and Cloudflare Transform Rule |
| Betterway OS | `BW_CMS_REVALIDATE_SECRET` | The same value as the website |
| Betterway OS | `SUPABASE_SERVICE_ROLE_KEY` | Needed for document storage; without it uploads return 503 |

The default OS address in `src/data/site.ts` is only a fallback. Always set the two OS addresses above.

## Testing after a change

1. Submit `/apply` with a test client and a partner link (`/apply?ref=BWP-XXXXX`).
2. In the portal: check the stage, upload a PDF, send a message, sign out and sign in again.
3. In Betterway OS: open the case, open the uploaded file, reply to the message.
4. Register a partner, check that sign-in is refused while pending, approve the partner in the OS, then sign in and
   confirm the referral shows only the first name and stage.
5. Delete the test case and test partner afterwards.
