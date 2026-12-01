# TITANOS outbound webhooks

TITANOS signs every delivery with the [Standard Webhooks](https://www.standardwebhooks.com) scheme. Anything that can receive an HTTPS POST can receive TITANOS events.

Status today: the signing, retry, delivery log, replay and safety layer is built and tested on the branch, and nothing is live until the migration and the sealing key are deployed. The only event raised by the product itself is `webhook.endpoint.disabled`. The other events in the catalogue are listed as planned until the event spine fires them. The settings page shows the same status per event.

## Headers

| Header | Meaning |
|---|---|
| `webhook-id` | The event id. The same on every retry and replay, so use it to ignore repeats. |
| `webhook-timestamp` | Unix seconds when this attempt was sent. Reject anything more than 5 minutes from your clock. |
| `webhook-signature` | `v1,<base64 HMAC-SHA256>`. Several space-separated values appear for 24 hours after you rotate a secret. |

The signed content is `<webhook-id>.<webhook-timestamp>.<raw body>`. The key is the base64 text after `whsec_`. Use the raw body exactly as received.

## Rules for your endpoint

- HTTPS only, port 443 or 8443, a public hostname. No IP addresses, no `localhost`, no private or internal names, no redirects (a redirect counts as a failed delivery).
- Answer with any 2xx within 10 seconds. Anything else is retried at 30 seconds, 5 minutes, 30 minutes, 2 hours, 6 hours, 12 hours and 24 hours (8 attempts over about 44.6 hours). Retries and the five day switch-off run from a scheduled tick, and no cron trigger is registered yet, so until one is, a failed delivery is retried only when something calls the tick. A 410 switches the endpoint off. Five days of failures switches it off and emails you.
- Delivery is at least once and order is not guaranteed. Use `webhook-id` to ignore repeats and `seq` (when present) to order.

## Reference code

`verify.mjs` (Node), `verify.py` (Python) and `verify.sh` (openssl) in this folder are run against the published test vector by `scripts/test_webhooks_docs.mjs`. Snippets for Go, PHP and C# are not written yet.

Test vector: secret `whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw`, id `msg_p5jXN8AQM9LWM0D4loKWxJek`, timestamp `1614265330`, body `{"test": 2432232314}`, signature `v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=`.
