# titanos-booking-api

Cloudflare Worker behind the titanos.tech booking calendar. Storage is one KV namespace (`BOOKINGS`). No server, no database.

## Routes

| Route | What it does |
| --- | --- |
| `GET /slots?from=YYYY-MM-DD&days=N` | Bookable 30 minute slots in Australia/Brisbane |
| `POST /book` | Books a slot, alerts Kyle on Telegram |
| `GET /ics/<id>` | Calendar invite for a booking |
| `POST /cancel` | Cancels with `{booking_id, cancel_token}` |
| `POST /audit` | Free-audit form, alerts Kyle on Telegram |
| `GET /admin/bookings` | Owner list of bookings (needs `ADMIN_TOKEN`) |
| `GET /admin/blocked`, `PUT/DELETE /admin/block/YYYY-MM-DD` | Owner day-off control (needs `ADMIN_TOKEN`) |

## Deploy

Run from this folder. The Cloudflare token comes from the environment and is never written to a file.

```bash
cd titanos-next/booking-api
set -a; . ~/.titanos_env; set +a          # exports CLOUDFLARE_API_TOKEN (do not echo it)
npm install
npx wrangler whoami                         # confirms the token works

# 1. KV namespace, once
npx wrangler kv namespace create BOOKINGS   # prints an id: paste it into wrangler.toml [[kv_namespaces]] id

# 2. Secrets, once (each prompts for the value, nothing lands in git)
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_DM_ID
npx wrangler secret put ADMIN_TOKEN         # optional, 32+ random characters: openssl rand -hex 24

# 3. Deploy
npx wrangler deploy
```

Without `ADMIN_TOKEN` (or with one shorter than 16 characters) every `/admin/*` route returns 404, so the admin door stays shut by default.

## Where it lives

Two options, pick one:

1. **workers.dev (works straight away).** `wrangler deploy` prints `https://titanos-booking-api.<account>.workers.dev`. Set that as `PUBLIC_BASE_URL` in `wrangler.toml` and as the one constant in `lib/booking.ts` on the site.
2. **api.titanos.tech (tidier).** The zone is on the same Cloudflare account, so add to `wrangler.toml`:

   ```toml
   routes = [{ pattern = "api.titanos.tech", custom_domain = true }]
   ```

   Redeploy. Cloudflare creates the DNS record and certificate. Then set `PUBLIC_BASE_URL = "https://api.titanos.tech"` and update `lib/booking.ts`.

CORS is limited to `ALLOWED_ORIGINS` in `wrangler.toml` (https://titanos.tech plus localhost for tests).

## Opening hours

All times are Australia/Brisbane (UTC+10, no daylight saving). The hours, slot length, notice and horizon live at the top of `src/lib.ts`:

- `windowFor(weekday)`: Mon to Fri 16:00 to 22:00, Sat and Sun 18:00 to 22:00.
- `SLOT_MIN = 30`, `MIN_NOTICE_MIN = 120`, `MAX_DAYS = 21`.

Edit those, run `npm test`, redeploy. Slots are generated, never stored, so a change applies to every future day at once. Existing bookings are kept.

## Blocking a day off

A key named `blocked:YYYY-MM-DD` closes that whole Brisbane day. `src/admin.ts` exports `isDayBlocked` and `applyBlocked`; `/slots` marks those slots unavailable and `/book` must refuse them.

```bash
# with wrangler (no admin token needed)
npx wrangler kv key put --binding=BOOKINGS "blocked:2026-12-25" "1"
npx wrangler kv key delete --binding=BOOKINGS "blocked:2026-12-25"

# or over HTTP with the admin token
curl -X PUT    -H "Authorization: Bearer $ADMIN_TOKEN" https://api.titanos.tech/admin/block/2026-12-25
curl -X DELETE -H "Authorization: Bearer $ADMIN_TOKEN" https://api.titanos.tech/admin/block/2026-12-25
curl           -H "Authorization: Bearer $ADMIN_TOKEN" https://api.titanos.tech/admin/blocked
```

Existing bookings on a blocked day are not cancelled automatically. Check `/admin/bookings?from=...&to=...` first.

## Seeing bookings

1. **Telegram.** Every booking, cancel and audit request sends a message with the name, business, topic, Brisbane time, email and phone. If Telegram fails twice the alert is kept in KV as pending and retried.
2. **Admin list (optional).**

   ```bash
   curl -H "Authorization: Bearer $ADMIN_TOKEN" \
     "https://api.titanos.tech/admin/bookings?from=2026-12-01&to=2026-12-31&status=booked"
   ```

   Sorted by start time. `status` is `booked` or `cancelled`. Cancel tokens are never returned.

## KV layout

| Key | Value |
| --- | --- |
| `booking:<id>` | JSON booking record (includes `start_iso`, `status`) |
| `blocked:YYYY-MM-DD` | `1` |

Other lanes add their own prefixes (rate-limit counters, pending alerts). `src/admin.ts` only reads `booking:` and `blocked:`.

## Tests

```bash
npm test      # node --test, no network, in-memory KV fake
```

## Privacy

Details are used only to run the call or audit. Nothing personal is written to logs.
