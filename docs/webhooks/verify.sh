#!/usr/bin/env bash
# Print the Standard Webhooks signature for a delivery: verify.sh <secret> <webhook-id> <webhook-timestamp> <raw-body-file>
# Compare the output with an entry in the webhook-signature header. Needs openssl, base64 and xxd.
set -euo pipefail
secret="${1#whsec_}"; id="$2"; ts="$3"; body="$4"
key_hex="$(printf '%s' "$secret" | base64 -d | xxd -p -c 256)"
sig="$({ printf '%s.%s.' "$id" "$ts"; cat "$body"; } | openssl dgst -sha256 -mac HMAC -macopt "hexkey:$key_hex" -binary | base64)"
printf 'v1,%s\n' "$sig"
