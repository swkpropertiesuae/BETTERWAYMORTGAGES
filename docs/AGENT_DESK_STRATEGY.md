# The Betterway Agent Desk: market study and plan

Draft for the owner, 16 Dec 2026. Companion to `docs/BRAND_AND_BUSINESS_PLAN.md`.
As agreed for team documents, no other firm is named here. Firms are described by their business model. The study draws on public websites, press releases and app-store listings read on 16 Dec 2026; terms can change, so check before quoting.

---

## 1. How the market works for agents today

Every large digital mortgage broker in the UAE now runs an agent programme. They all offer the same four things:

1. A referral link or app to submit a buyer
2. Live tracking of the case
3. A share of the broker's bank-paid fee on disbursal, now advertised from about 30% up to 50%
4. Account executives and agent training sessions

So commission percentage and a tracking app are **table stakes**. Nobody wins an agent on those for long. Matching a higher split only starts a price war that cuts every broker's margin.

## 2. The loophole: most of them also want the agent's buyer

The four business models in the market:

| Model | What it does besides mortgages | What it means for the agent who refers a buyer |
|---|---|---|
| **A. Platform with its own brokerage** | Runs an in-house real estate team (still growing by acquisition), sells off-plan projects on its own site, and advertises "access to pre-approved buyers" to agents | The buyer the agent refers is now inside a firm that also sells property |
| **B. Platform that matches buyers to properties** | Its agent app offers to "match your properties with ready buyers"; it runs a buyer concierge and a cash referral scheme open to anyone, friends and family included | A pre-approved buyer becomes a lead the platform can match with *other* agents' listings |
| **C. Broker owned by a property portal** | Part of the portal agents pay to list on | Buyer finance data sits with the company that sells agents their leads |
| **D. Comparison-led brokers** | Compete on bank count, speed and the highest referral split | Fewer conflicts, but nothing beyond price; agents switch for a better split |

The pattern: models A to C are **two-sided**. They pay the agent for the buyer, then the buyer, now pre-approved and in their system, is exactly the asset their property side wants. A pre-approved buyer is the most valuable lead in Dubai real estate. Agents know this. Many already hesitate to introduce a buyer early, and that is the biggest reason deals start late and fall through.

None of them can credibly promise "we will never sell your buyer a property", because selling property is part of their plan.

**Betterway can promise it, because it is finance only.** The DET licence is for mortgage brokerage. We do not sell property, list projects, or run agents. That is the opening: be the one mortgage desk that is structurally on the agent's side.

## 3. Positioning to agents

> **The mortgage desk that never competes with you.**
> Finance only. Your buyer stays yours. Your commission is protected in writing.

Short form for ads and WhatsApp: **Finance only. Your buyer stays yours.**

This counters the competition without naming anyone. Every agent fills in the comparison themselves.

## 4. The Agent Protection Pledge (approved by the owner 16 Dec 2026; live on `/partners`)

1. **We never sell property.** No in-house agents, no project sales, no listings.
2. **Your buyer is never matched to another agent or listing.** Not now, not after the deal.
3. **Your buyer is locked to you.** The moment you submit a buyer, the OS records you as the introducer, with a timestamp. Anyone else who later sends the same buyer for the same purchase gets no credit.
4. **Repeat business stays yours.** If your buyer comes back to us within 24 months for the next purchase or a refinance, you are offered the referral share again. *(Period set by the owner 16 Dec 2026: 24 months. Share: the agent's agreed referral share.)*
5. **Paid within 14 days.** Your share is paid within 14 days of disbursal, and the dashboard shows the countdown.
6. **No cold calls to your buyer about property.** We only discuss finance.

If we break the pledge, the agent can see it, because the OS shows the attribution record. That is what makes it believable.

Compliance check before launch: the pledge wording, the 24-month clause and referral payments must be cleared against CBUAE consumer-protection rules and each bank's broker agreement, and disclosed to the buyer.

## 5. BetterReady Brief (replaces "Deal Passport")

Same idea, new name, in line with the Better product family (BetterHub, BetterClose, BetterVault).

Within 48 working hours of complete documents, the agent receives a one-page **BetterReady Brief** to show a seller or developer:

- Price band and maximum loan the buyer is assessed for, with the banks likely to lend
- Readiness: documents complete, DBR headroom, credit clear, salary-transfer status
- Open risks and how they are being fixed
- Adviser name, licence number, date and expiry of the assessment
- In bold: *Adviser assessment, not a bank approval*

The Brief goes **only to the introducing agent** and the buyer. It is never posted to a buyer pool. This is the practical difference from a "ready buyer" marketplace.

## 6. The complete Agent Desk, built on Betterway OS

What exists today (see `docs/PORTALS_AND_OS.md`):
- Agent registration with office approval (`/partners/register`)
- Referral link `?ref=BWP-XXXXX`, kept for the visit and attached to the case
- Partner dashboard: client first name, case stage, commission status and amounts (`/partners/dashboard`)
- Payouts page and co-branded tools (`/partners/payouts`, `/partners/co-branded-tools`)
- Strict data limits: agents never see documents, income, bank or rate details

What to build next, in order:

| # | Feature | Where | Why it matters to agents |
|---|---|---|---|
| 1 | **Introducer lock**: first-introducer timestamp on the case, shown to the agent as "Protected since [date]" | OS case record + partner dashboard | Makes the pledge visible |
| 2 | **Payout clock**: days since disbursal and the date the share is due | Partner dashboard, payouts page | Trust in being paid |
| 3 | **BetterReady Brief** generator from the eligibility stage, PDF to the introducing agent only | OS | Agents win offers |
| 4 | **Stage alerts on WhatsApp**: pre-approval, valuation booked, valuation result, final offer letter, transfer date | OS notifications | No chasing |
| 5 | **Deal rescue flag**: agent taps "help, deal at risk"; a senior adviser responds within one working day | Partner dashboard + OS task | Saves falling deals |
| 6 | **Weekly rate card** broadcast to approved partners | OS Website Studio / messaging | A reason to open Betterway every week |
| 7 | **Repeat-business watch**: past buyers coming back are tagged to the original agent | OS | Long-term trust |
| 8 | **Agent scorecard**: cases sent, closed, average days to transfer, total paid | Partner dashboard | Agents show results to their brokerage |

Privacy stays as it is: the agent sees stage and dates, never the buyer's income, bank statements or rate.

## 7. Going after the top agents

1. **List:** the top 300 agents by active listings in the communities with the most mortgage-funded deals.
2. **Message:** "Finance only. Your buyer stays yours." Lead with the pledge, then the BetterReady Brief, then the payout clock. Commission comes last: 40% of our bank-paid fee (set 16 Dec 2026), inside the market range and not raised to win an agent. The website never shows the figure; it promises "an attractive share" and the number is given in the written agreement (18 Dec 2026).
3. **Proof:** the signed pledge, a sample Brief, a live dashboard demo, and one closed case from that community.
4. **Visit:** senior adviser in person at the agency, 20 minutes, morning meeting slot.
5. **Keep:** quarterly scorecard review, the weekly rate card, and Certified Partner recognition.

Targets stay as in the main plan: 10 active agents in month 1, 50 by month 3, 150 by month 6.

## 8. What we will not do

- Start a commission race. Our 40% share stays fixed; we win on protection and payout speed.
- Sell property, list projects or build a buyer pool, ever. It would destroy the one advantage others cannot copy.
- Run public cash-prize referral schemes. They attract volume, not agents' trust.
- Criticise other firms by name in marketing. The pledge speaks for itself.

## 9. Decisions needed from the owner

1. Approve the agent line *"Finance only. Your buyer stays yours."*
2. ~~Set the repeat-business period~~ Set 16 Dec 2026: 24 months, at the agent's 40% referral share.
3. ~~Set the payout clock~~ Set 16 Dec 2026: 14 days after disbursal.
4. Agree the build order for the OS features in section 6.
5. Arrange the legal review of the pledge and the BetterReady Brief wording.
