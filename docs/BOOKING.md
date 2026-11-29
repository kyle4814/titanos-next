# Booking calendar: owner guide

The /book page on titanos.tech talks to the booking Worker in `booking-api/`. This page is the short version for running it. Deploy detail is in `booking-api/README.md`.

## What visitors get

- Call slots of 30 minutes, shown in Brisbane time (with their own time beside it if different).
- Hours (Brisbane): Mon to Fri 4pm to 10pm, Sat and Sun 6pm to 10pm.
- At least 2 hours notice, up to 21 days ahead, one booking per slot.
- A confirmation with an "Add to calendar" file.

## What you get

- A Telegram message for every booking, cancellation and free-audit request: name, business, topic, Brisbane time, email, phone.
- Optional: a list of bookings at `GET /admin/bookings` (needs the `ADMIN_TOKEN` secret).

## Everyday jobs

| Job | How |
| --- | --- |
| See upcoming bookings | Telegram history, or `curl -H "Authorization: Bearer $ADMIN_TOKEN" https://api.titanos.tech/admin/bookings?status=booked` |
| Take a day off | `curl -X PUT -H "Authorization: Bearer $ADMIN_TOKEN" https://api.titanos.tech/admin/block/YYYY-MM-DD` |
| Reopen it | same URL with `-X DELETE` |
| Change hours | edit `windowFor` in `booking-api/src/lib.ts`, run `npm test`, `npx wrangler deploy` |
| Rotate a secret | `npx wrangler secret put <NAME>` |

A blocked day is stored as the KV key `blocked:YYYY-MM-DD`. Bookings already made on that day stay; contact those people yourself.

## Setup checklist (one time)

1. `wrangler kv namespace create BOOKINGS`, paste the id into `wrangler.toml`.
2. `wrangler secret put` for `TELEGRAM_BOT_TOKEN`, `TELEGRAM_DM_ID`, `ADMIN_TOKEN`.
3. `wrangler deploy` with `CLOUDFLARE_API_TOKEN` exported from `~/.titanos_env`.
4. Choose the address: the workers.dev URL, or `api.titanos.tech` via a custom domain route.
5. Put that address in the one constant in `lib/booking.ts`, rebuild and publish the site.
6. Make a test booking, confirm the Telegram alert arrives, then cancel it.

## If something looks wrong

- No Telegram alert: the booking is still saved. The alert sits in KV as pending and retries. Check the bot token and DM id secrets.
- Slots empty: check `ALLOWED_ORIGINS` includes https://titanos.tech and that the API base URL constant is right.
- Admin returns 404: `ADMIN_TOKEN` is not set, or is shorter than 16 characters.
- Admin returns 401: wrong token.

## Privacy

Details are used only to run the call or audit, as the privacy page says (/privacy).
