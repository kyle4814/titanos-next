# Money map

Every paid offer on titanos.tech, what it costs, which catalogue id (if any) it maps to, where it is sold and how it is bought today.
Read 2026-12-01 from the worktree at origin/main e488c70a0. Prices are AUD, no GST charged. Payments are live; this map was built from code only, no Stripe calls were made and no payment link was opened.

Sources: `lib/pricing.ts` (single source of truth for prices), `portal-api/src/catalogue.ts` (portal catalogue, pinned to the prices by `scripts/test_portal_catalogue.mjs`), `lib/offers/*`, `lib/products/*`, `lib/shop/*`, `lib/privacyCare.ts`, `lib/config.ts`.

## 1. Two ways to buy

| Rail | What it is | Used by |
|---|---|---|
| Portal checkout | Sign in by email link, prove the domain where the product touches one, pay on Stripe (worker `portal-api`, `startCheckout` in `lib/portal.ts`). Creates a purchase row, so refunds, invoices and cancel work from `/app/billing`. | The 10 catalogue ids below, through `/order/ai`, `/order/compliance`, `/order/leads`, `/order/monitor` (all `PortalCheckout.tsx`). |
| Loose Stripe payment link | A `buy.stripe.com` link opened from a BUY NOW button. No portal account, no domain proof, no purchase row in the portal. | The 29 offers in `lib/offers/links.json`, the 14 guides and checklists in `lib/products/links.json`, the two Privacy Care links in `lib/privacyCare.ts`. |

The rule applied here: if a catalogue id exists, the marketing page sends the buyer to the portal checkout. Everything without a catalogue id keeps its payment link, because the portal cannot sell it yet.

## 2. Portal catalogue (self-serve through the portal)

| Catalogue id | Price | Mode | Marketing page(s) | How it is bought today |
|---|---|---|---|---|
| monitor_monthly | AU$149/mo | subscription | /monitor, /pricing, /order/monitor | portal checkout, `/order/monitor?plan=monthly` |
| monitor_annual | AU$1,490/yr | subscription | /monitor, /pricing, /order/monitor | portal checkout, `/order/monitor?plan=annual` |
| compliance_pack | AU$5,997 one-off | payment | /compliance, /offers/privacy-essential-eight-pack, /pricing | portal checkout, `/order/compliance` (the offer page used to use a loose payment link) |
| ai_growth | AU$1,500/mo, 3-month minimum | subscription | /ai-delivery, home partnership stack, /pricing, TierQuiz | portal checkout, `/order/ai?tier=growth` |
| ai_ops | AU$2,500/mo, 3-month minimum | subscription | same | `/order/ai?tier=ops` |
| ai_embedded | AU$5,000/mo, 3-month minimum | subscription | same | `/order/ai?tier=embedded` |
| leads_starter | AU$497 one-off (250 contacts) | payment | /leads, /pricing | `/order/leads?tier=starter` |
| leads_growth | AU$1,497 one-off (1,000 contacts) | payment | /leads, /pricing | `/order/leads?tier=growth` |
| leads_campaign | AU$3,497 one-off (3,000 contacts) | payment | /leads, /pricing | `/order/leads?tier=campaign` |
| leads_retainer | AU$990/mo (500 contacts/mo) | subscription | /leads (no row on /pricing) | `/order/leads?tier=retainer` |

Price check: `lib/pricing.ts` and the catalogue agree on all ten (pinned by `scripts/test_portal_catalogue.mjs`).

## 3. Offers sold on a loose Stripe payment link (no catalogue id)

103 offers are in `lib/offers/offers.json`: 30 READY, 48 CHECK, 24 BUILD, 1 KEY. Only READY offers can be bought; the rest show REGISTER INTEREST (a mailto to kyle@titanos.tech) or a free first step. The READY offers (shown on `/offers/<slug>` with BUY NOW, and on `/shop`):

| Offer slug | Price | Catalogue id | Page(s) | How bought |
|---|---|---|---|---|
| portfolio-watch | AU$499/mo | none (not in catalogue) | /offers/portfolio-watch, /shop | Stripe payment link (BUY NOW) |
| tender-intelligence-radar | AU$499/mo | none (not in catalogue) | /offers/tender-intelligence-radar, /shop | Stripe payment link (BUY NOW) |
| profit-mirror-care | AU$497 one-off | none (not in catalogue) | /offers/profit-mirror-care, /shop | Stripe payment link (BUY NOW) |
| bid-pack | AU$497 one-off | none (not in catalogue) | /offers/bid-pack, /shop | Stripe payment link (BUY NOW) |
| charity-profit-mirror | AU$497 one-off | none (not in catalogue) | /offers/charity-profit-mirror, /shop | Stripe payment link (BUY NOW) |
| supplier-cyber-readiness-pass | AU$149/mo | none (not in catalogue) | /offers/supplier-cyber-readiness-pass, /shop | Stripe payment link (BUY NOW) |
| global-tender-desk | AU$349/mo | none (not in catalogue) | /offers/global-tender-desk, /shop | Stripe payment link (BUY NOW) |
| incumbent-brief | AU$149 one-off | none (not in catalogue) | /offers/incumbent-brief, /shop | Stripe payment link (BUY NOW) |
| funder-fit-dossier | AU$129 one-off | none (not in catalogue) | /offers/funder-fit-dossier, /shop | Stripe payment link (BUY NOW) |
| eu-ted-small-lot-radar | AU$79/mo | none (not in catalogue) | /offers/eu-ted-small-lot-radar, /shop | Stripe payment link (BUY NOW) |
| story-leads-weekly | AU$149/mo | none (not in catalogue) | /offers/story-leads-weekly, /shop | Stripe payment link (BUY NOW) |
| investigation-cut | AU$990 one-off | none (not in catalogue) | /offers/investigation-cut, /shop | Stripe payment link (BUY NOW) |
| electorate-dollar-map | AU$149/mo | none (not in catalogue) | /offers/electorate-dollar-map, /shop | Stripe payment link (BUY NOW) |
| msp-prospect-feed | AU$299/mo | none (not in catalogue) | /offers/msp-prospect-feed, /shop | Stripe payment link (BUY NOW) |
| monitor-wholesale | AU$49/mo | none (not in catalogue) | /offers/monitor-wholesale, /shop | Stripe payment link (BUY NOW) |
| broker-renewal-scan | AU$1,497 one-off | none (not in catalogue) | /offers/broker-renewal-scan, /shop | Stripe payment link (BUY NOW) |
| franchise-posture-board | AU$1,500/mo | none (not in catalogue) | /offers/franchise-posture-board, /shop | Stripe payment link (BUY NOW) |
| association-member-kit | AU$490/mo | none (not in catalogue) | /offers/association-member-kit, /shop | Stripe payment link (BUY NOW) |
| agency-white-label-audit | AU$29 one-off | none (not in catalogue) | /offers/agency-white-label-audit, /shop | Stripe payment link (BUY NOW) |
| recruiter-contract-winner-feed | AU$390/mo | none (not in catalogue) | /offers/recruiter-contract-winner-feed, /shop | Stripe payment link (BUY NOW) |
| subbie-finder-channel | AU$590/mo | none (not in catalogue) | /offers/subbie-finder-channel, /shop | Stripe payment link (BUY NOW) |
| subbie-finder-lite | AU$99/mo | none (not in catalogue) | /offers/subbie-finder-lite, /shop | Stripe payment link (BUY NOW) |
| payee-domain-change-watch | AU$49/mo | none (not in catalogue) | /offers/payee-domain-change-watch, /shop | Stripe payment link (BUY NOW) |
| instant-email-domain-check | AU$19 one-off | none (not in catalogue) | /offers/instant-email-domain-check, /shop | Stripe payment link (BUY NOW) |
| free-tender-digest | AU$0 one-off | none (not in catalogue) | /offers/free-tender-digest, /shop | free first step, /scan#request |
| privacy-adm-fix | AU$197 one-off | none (not in catalogue) | /offers/privacy-adm-fix, /shop | Stripe payment link (BUY NOW) |
| privacy-essential-eight-pack | AU$5,997 one-off | compliance_pack | /offers/privacy-essential-eight-pack, /shop | portal checkout /order/compliance (fixed in this change) |
| subbie-finder | AU$99/mo | none (not in catalogue) | /offers/subbie-finder, /shop | Stripe payment link (BUY NOW) |
| trade-panel-pack | AU$497 one-off | none (not in catalogue) | /offers/trade-panel-pack, /shop | Stripe payment link (BUY NOW) |
| scam-shield-for-tradies | AU$149/mo | none (not in catalogue) | /offers/scam-shield-for-tradies, /shop | Stripe payment link (BUY NOW) |

`free-tender-digest` is READY with price AU$0 and no payment link on purpose (free first step).

## 4. Guides, checklists and templates (`/products/<slug>`)

All 14 have a payment link in `lib/products/links.json` and a published price in `lib/products/products.ts` (pricebook rows, PUBLISHED 2026-11-29).

| Product | Price | Catalogue id | Page(s) | How bought |
|---|---|---|---|---|
| dmarc-setup-guide (guide) | AU$49 one-off | none | /products/dmarc-setup-guide | Stripe payment link (BUY NOW) |
| spoofguard-self-check-checklist (checklist) | AU$15 one-off | none | /products/spoofguard-self-check-checklist | Stripe payment link (BUY NOW) |
| essential-eight-ml1-checklist (checklist) | AU$30 one-off | none | /products/essential-eight-ml1-checklist | Stripe payment link (BUY NOW) |
| privacy-policy-template-pack (template) | AU$30 one-off | none | /products/privacy-policy-template-pack | Stripe payment link (BUY NOW) |
| privacy-adm-wording-guide (guide) | AU$29 one-off | none | /products/privacy-adm-wording-guide | Stripe payment link (BUY NOW) |
| five-jurisdiction-privacy-bundle (template) | AU$49 one-off | none | /products/five-jurisdiction-privacy-bundle | Stripe payment link (BUY NOW) |
| breach-response-runbook (template) | AU$30 one-off | none | /products/breach-response-runbook | Stripe payment link (BUY NOW) |
| vendor-risk-register-template (template) | AU$15 one-off | none | /products/vendor-risk-register-template | Stripe payment link (BUY NOW) |
| customer-dossier-method-guide (guide) | AU$100 one-off | none | /products/customer-dossier-method-guide | Stripe payment link (BUY NOW) |
| quote-follow-up-playbook (playbook) | AU$30 one-off | none | /products/quote-follow-up-playbook | Stripe payment link (BUY NOW) |
| invoice-chasing-playbook (playbook) | AU$30 one-off | none | /products/invoice-chasing-playbook | Stripe payment link (BUY NOW) |
| efficiency-proof-pack (guide) | AU$100 one-off | none | /products/efficiency-proof-pack | Stripe payment link (BUY NOW) |
| course-ai-for-tradies (course) | AU$100 one-off | none | /products/course-ai-for-tradies | Stripe payment link (BUY NOW) |
| course-email-security-for-owners (course) | AU$100 one-off | none | /products/course-email-security-for-owners | Stripe payment link (BUY NOW) |

## 5. Privacy Care for online stores (`/privacy-care`)

| Part | Price | Catalogue id | How bought |
|---|---|---|---|
| Privacy Care bundle (policy updates AU$99/mo + risk checks AU$49/mo) | AU$149/mo, 3-month minimum | none | `BuyButton` to the payment link in `lib/privacyCare.ts` (`links.bundle`) |
| Checkout and shopper data map plus policy rewrite | AU$490 one-off | none | `BuyButton` to `links.mapRewrite` |

## 6. Not self-serve (a call or a form)

| Offer | Price shown | Page | How bought |
|---|---|---|---|
| Enterprise: governance AU$49,997, multi-entity AU$74,997, AI Act AU$99,997, SOC AU$24,997/mo, monitoring AU$14,997/mo, board advisory AU$7,997/mo, OEM AU$149,997/yr | anchors in `lib/pricing.ts` | /enterprise, /pricing (range row) | book a call (`/contact`), scoped before anything is signed |
| Job Flow for tradies | AU$249/mo (`JOB_FLOW_MONTHLY`) | /tradies | not a catalogue id and no payment link found; sold by conversation. Not verified live. |
| Free scan | AU$0 | /scan | form, no card |
| Shop generator and "not on a shelf" | quote | /shop, /contact | quote by email, "Quote before you pay" |
| Courses (`/courses`) | see page | /courses | outside this map's owned files; not inventoried |

## 7. Pages and their buy buttons

| Page | Component | Goes to | Status after this change |
|---|---|---|---|
| /monitor (3 places) | `MonitorCheckoutButton` | `/order/monitor?plan=monthly|annual` | FIXED. Before: POST to `api.titanos.tech/checkout/monitor` (old Flask route, no portal account, no domain proof, no portal purchase row). Now a plain link, works without JavaScript. |
| /monitor "ENQUIRE FIRST" (3 places) | `AnimatedButton` | `/contact` | FIXED. It pointed at the paid checkout page while saying enquire. Now "ASK A QUESTION FIRST" to /contact. |
| /order/ai, /order/leads, /order/monitor | `PortalCheckout` | portal API | FIXED. `?tier=` and `?plan=` were ignored, so "Start with Embedded", "Order Campaign" and the annual Monitor links all opened with the first product selected. A buyer could pay for the wrong tier. Now preselects the product the link names (`lib/orderPick.ts`). |
| /pricing | none | none | FIXED. The page listed prices with no way to buy. Each row now links to its order page. |
| /offers/privacy-essential-eight-pack | `AnimatedButton` BUY NOW | `/order/compliance` | FIXED. It used the same loose payment link as the compliance pack, which has a catalogue id. |
| /offers/[slug] (other 28 READY) | `AnimatedButton` BUY NOW | payment link | OK, no catalogue id. |
| /products/[slug] | `AnimatedButton` BUY NOW | payment link | OK, no catalogue id. |
| /privacy-care | `BuyButton` (4 places) | payment links | OK, no catalogue id. |
| /shop | `OfferTile` | `/offers/<slug>` | OK. All 30 shelf hrefs resolve to a built route. |
| /compliance | `AnimatedButton` (3 places) | `/order/compliance` | OK. |
| /leads | `PricingCard` (4 places) | `/order/leads?tier=` | OK, now honoured by the checkout. |
| /ai-delivery, home stack, TierQuiz | `AnimatedButton` / link | `/order/ai?tier=` | OK, now honoured by the checkout. |

## 8. Broken, dead or still bypassing (read-only findings)

Checked: every `buy.stripe.com` key in `links.json` has a matching offer or product slug (no orphans, no duplicate URLs); every READY offer has a link except `free-tender-digest` (by design); every shop href resolves. Payment links themselves were not opened, so whether each Stripe link is still active is UNKNOWN.

Open items outside the files this task owns:

1. `app/compliance/page.tsx` line 197 puts `SITE.STRIPE_COMPLIANCE_LINK` (a loose payment link) in the page's Offer JSON-LD `url`. Search engines and AI agents are told to buy there, bypassing the portal. Change the structured data url to `https://titanos.tech/order/compliance` and delete `STRIPE_COMPLIANCE_LINK` from `lib/config.ts` once nothing reads it. The same payment link is also `links.json["privacy-essential-eight-pack"]` (still used for the Stripe-side product).
2. `docs/audit_rules.md`, `scripts/discovery_check.mjs` (`DECLARED_API` still lists `/checkout/monitor`) and `lib/config.ts` (`API_BASE_URL` comment) still describe the old Monitor POST. The route can stay on the old worker; nothing on the site calls it now.
3. Job Flow (AU$249/mo) has a price in `lib/pricing.ts` and no checkout. Either add a catalogue id in `portal-api/src/catalogue.ts` or keep it a call.
4. Offers priced the same as a catalogue product but not the same product (`supplier-cyber-readiness-pass` AU$149/mo, `franchise-posture-board` AU$1,500/mo) stay on payment links on purpose. If they become portal products they need catalogue ids and a worker deploy.
5. Loose payment links produce no portal purchase row, so refunds and cancel for those 45 links are handled by hand, not from `/app/billing`.
6. `leads_retainer` is on `/order/leads` and the catalogue but has no row on `/pricing` (trace file `lib/site-data/pricing-trace.json` has no row for it).

## 9. Tests

`scripts/test_money_map.mjs` (in the manifest): tier/plan preselect, every `/pricing` order link resolves to a built route and a catalogue id, the compliance offer uses the portal, the Monitor buttons do not POST to the legacy route.
