"""Verify a TITANOS webhook (Standard Webhooks). Python 3.8+, standard library only.
Pass the RAW request body as a string, not a parsed object."""
import base64, hashlib, hmac, time


def verify_webhook(secret, headers, raw_body, now=None, tolerance=300):
    wid, ts, sigs = headers.get("webhook-id"), headers.get("webhook-timestamp"), headers.get("webhook-signature")
    if not (wid and ts and sigs):
        return False
    now = int(time.time()) if now is None else now
    if abs(now - int(ts)) > tolerance:
        return False
    key = base64.b64decode(secret.removeprefix("whsec_") if hasattr(secret, "removeprefix") else secret[6:] if secret.startswith("whsec_") else secret)
    want = base64.b64encode(hmac.new(key, f"{wid}.{ts}.{raw_body}".encode(), hashlib.sha256).digest()).decode()
    return any(s.split(",", 1)[0] == "v1" and hmac.compare_digest(s.split(",", 1)[1], want) for s in sigs.split(" ") if "," in s)
