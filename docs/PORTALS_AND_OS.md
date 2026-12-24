# The Betterway Hub, live chat and Betterway OS

Clients and partners apply and sign in at the **Betterway Hub** (`https://hub.betterwaymortgages.ae`), which is part of
Betterway OS. The website links there and keeps no accounts or application forms of its own. What the website does send
to Betterway OS itself is leads and live chat, through its own server, so the shared secret never reaches a browser.

```
Apply / Sign in ──► hub.betterwaymortgages.ae                       (Betterway OS)
Forms and chat  ──► betterwaymortgages.ae/api/os/{leads,live-chat}  (Cloudflare Worker)
                         │  origin check · size limit · signed body · signed visitor IP · no caching
                         ▼
                    Betterway OS /api/v1/{intake/leads,live-chat}   ──► Enquiries, alerts to the team
```

## Links to the Hub

All links come from `src/data/hub-links.ts`.

| Link | Opens |
|---|---|
| `/` | The Hub's front page. BetterCore links (menu, footer, home page) open this for now |
| `/?for=client&do=apply` | The mortgage application. `ref=BWP-0042` credits a partner; `price`, `loan`, `income` and `residency` fill in the form |
| `/?for=client&do=signin` | Client sign-in |
| `/?for=client&do=ask` | A question without an application |
| `/?for=partner&do=apply` | Partner application. `invite=CODE` credits the partner who sent the invitation |
| `/?for=partner&do=signin` | Partner sign-in |

- No page links to Betterway OS or to a portal address. `SITE.osUrl` and `SITE.osLeadIntakeUrl` are for the server only;
  a test in `src/lib/hub-and-chat.test.ts` fails if a page uses them.
- `/edge` stays for search visitors and describes BetterCore; its sign-in button opens the Hub.
- `/apply` and `/partners/register` stay for search visitors: they explain the steps and lead to the Hub.
- `/apply?ref=`, `/partners/register?invite=`, `/portal`, `/portal/login`, `/portal/dashboard`, `/partners/login` and
  `/partners/dashboard` redirect to the Hub (`next.config.mjs`), so links sent out earlier keep working.
- A visitor who came with a partner link and applies later still counts for that partner: the code is kept for 90 days
  and added to the Hub link when it is clicked (`carryPartnerCode` in `src/lib/attribution.ts`).

## Live chat

1. The visitor writes. `POST /api/os/live-chat` sends the message, signed, to `/api/v1/live-chat/messages`.
2. It appears under **Enquiries** in Betterway OS and the team is alerted, again after one hour without an answer. With
   a phone number it also becomes a lead.
3. The team answers in Enquiries. The chat asks `POST /api/os/live-chat/poll` for new answers every 4 seconds while it is
   open and every 30 seconds while it is closed, where the button shows the number of new answers.

The chat's key is a random UUID in the visitor's browser and is only sent in request bodies: whoever has it can read
that chat. "Sent" is shown only when Betterway OS has the message; otherwise the visitor sees "Not sent", a button to
try again and the phone number.

## Security

- **Shared secret:** `BW_INTAKE_HMAC_SECRET` must hold the same value on the website and on Betterway OS. The site
  signs request bodies (`x-betterway-signature: sha256=…`) and the visitor's IP address with a timestamp
  (`x-betterway-client-ip`, `x-betterway-relay-ts`, `x-betterway-relay-sig`, valid for five minutes). In production
  the OS refuses leads and chat messages when no secret is set.
- **Origin edge secret:** `BW_CLOUDFLARE_EDGE_SECRET` must hold the same value on Cloudflare Transform Rules, the
  website Worker, and Betterway OS. The OS rejects requests that bypass the edge without `x-betterway-edge-secret`.
  This header is strictly stripped before any lead is sent to `BW_LEAD_FALLBACK_WEBHOOK_URL`.
- **CMS revalidation secret:** `BW_CMS_REVALIDATE_SECRET` authenticates on-demand cache revalidation webhooks from
  Betterway OS Website Studio back to the website.
- **Cookies:** the website never forwards a visitor's cookies to Betterway OS.
- **Abuse limits:** same-origin check, request size limits and rate limits on the website, and again in the OS.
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

The default OS address in `src/data/site.ts` is only a fallback. Always set the two OS addresses above.

## Testing after a change

1. Open `/apply?ref=BWP-0042` and `/portal/login`: both must open the Hub.
2. Send a chat message, answer it in Betterway OS under Enquiries, and see the answer in the chat.
3. Close the chat, answer again: the button shows a number.
4. Close the test enquiry afterwards.
