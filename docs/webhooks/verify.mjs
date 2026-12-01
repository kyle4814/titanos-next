// Verify a TITANOS webhook (Standard Webhooks). Node 18+, no dependencies.
// usage in a handler: verifyWebhook(secret, headers, rawBody) -> true or false. Pass the RAW body text, not a parsed object.
import { createHmac, timingSafeEqual } from "node:crypto";

export function verifyWebhook(secret, headers, rawBody, nowSec = Math.floor(Date.now() / 1000), toleranceSec = 300) {
  const id = headers["webhook-id"], ts = headers["webhook-timestamp"], sigs = headers["webhook-signature"];
  if (!id || !ts || !sigs || Math.abs(nowSec - Number(ts)) > toleranceSec) return false;
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const want = createHmac("sha256", key).update(`${id}.${ts}.${rawBody}`).digest("base64");
  return sigs.split(" ").some((s) => {
    const [v, sig] = s.split(",");
    return v === "v1" && sig && sig.length === want.length && timingSafeEqual(Buffer.from(sig), Buffer.from(want));
  });
}
