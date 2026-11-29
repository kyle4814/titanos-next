# Free privacy audit form

Where: `/free-audit` (own page) and `/privacy-care` (top and bottom). Component: `components/FreeAuditForm.tsx`. Backend choice: `lib/forms.ts` (`FORM_CONFIG`), one file.

## Now: booking Worker API

`provider: "api"` (default). Submit POSTs JSON to `API_BASE/audit` (`lib/forms.ts`; the Worker sends Kyle a Telegram alert). If the request fails or times out (10 s) the visitor sees a mailto link, so nothing is lost. The CSP allows `book-api.titanos.tech`. Keep `API_BASE` equal to the constant in `lib/booking.ts` and the real Worker route. No new libraries.

## Previous default (no setup)

`provider: "mailto"`. On submit the visitor's email app opens, pre-filled to kyle@titanos.tech with the website, name, email, business type and message. They press send. The thank-you state tells them so. Works with no account and no key. The weakness: the visitor has to finish by pressing send, and someone with no email app configured can be lost.

## Switch to a real endpoint (one step)

Chosen: **Web3Forms** (free plan, no account or login, no card, key is safe to publish, email only).

1. Go to web3forms.com, enter kyle@titanos.tech, and copy the access key emailed to you.
2. In `lib/forms.ts` set `provider: "web3forms"` and `accessKey: "<that key>"`. Rebuild and deploy.

Submissions then arrive in kyle@titanos.tech with no email app needed on the visitor's side. If the request fails the visitor sees a mailto link instead, so nothing is lost. The site CSP already allows `api.web3forms.com`.

Free plan limits quoted from memory of Web3Forms' public pricing (about 250 submissions a month), not re-verified on 2026-11-29 because their site blocked the automated fetch: check the plan on web3forms.com before sending heavy ad traffic.

## Alternatives considered

| Option | Why not first |
| --- | --- |
| FormSubmit (`provider: "formsubmit"`, supported) | No key, but the first submission sends an activation email to click, and the recipient address sits in the page source. Good second choice. |
| Formspree free tier | Needs an account and a dashboard form id. |
| Google Forms POST | Cannot use our own fields cleanly, no JSON response (no-cors), answers land in a sheet, not an inbox. |
| Cloudflare Worker | Free, but needs Kyle's Cloudflare login to deploy and secrets; the repo has a portal Worker already, so this is the later upgrade for custom handling. |

## Tracking

- `free_audit_submit` is pushed to `window.dataLayer` on a successful send (fields: `form_source`, `business_type`, `method`). With the mailto fallback it fires when the email app is opened, which is the closest signal available.
- `begin_checkout` is pushed when a Stripe buy button on `/privacy-care` is clicked (`currency`, `value`, `items`).
- Honeypot submissions send nothing and fire nothing.
- The Google tag itself is not loaded by this change. The site CSP `script-src` does not yet allow googletagmanager.com; the tracking agent owns that.

Tests: `scripts/test_free_audit_form.mjs`.
