// Standard Webhooks signing (https://www.standardwebhooks.com). signature = base64(HMAC-SHA256(key, "<id>.<timestamp>.<body>")) where key is
// the base64-decoded part of "whsec_<base64>". The header carries "v1,<sig>" and, while a rotated secret overlaps, several space-separated.
// Verified against the published test vector in test/webhooks_sign.test.ts.
const enc = new TextEncoder();
const b64 = (u: Uint8Array) => { let s = ""; for (const x of u) s += String.fromCharCode(x); return btoa(s); };
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
export const TOLERANCE_SEC = 300;

export function newSecret(): string { return "whsec_" + b64(crypto.getRandomValues(new Uint8Array(32))); }
export function secretKeyBytes(secret: string): Uint8Array {
  const raw = secret.startsWith("whsec_") ? secret.slice(6) : secret;
  try { return unb64(raw); } catch { throw new Error("bad_secret"); }
}
export async function sign(secret: string, id: string, timestampSec: number, body: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", secretKeyBytes(secret) as BufferSource, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return "v1," + b64(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(`${id}.${timestampSec}.${body}`))));
}
export async function signatureHeader(secrets: string[], id: string, timestampSec: number, body: string): Promise<string> {
  return (await Promise.all(secrets.map((s) => sign(s, id, timestampSec, body)))).join(" ");
}
function safeEq(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
// What a receiver does. True only when the timestamp is inside the tolerance and ANY v1 signature matches ANY secret.
export async function verify(secrets: string[], h: { id: string; timestamp: string; signature: string }, body: string, nowSec: number, toleranceSec = TOLERANCE_SEC): Promise<boolean> {
  const ts = Number(h.timestamp);
  if (!Number.isInteger(ts) || Math.abs(nowSec - ts) > toleranceSec) return false;
  const given = h.signature.split(" ").map((x) => x.trim()).filter((x) => x.startsWith("v1,"));
  if (given.length === 0) return false;
  for (const s of secrets) {
    const want = await sign(s, h.id, ts, body);
    if (given.some((g) => safeEq(g, want))) return true;
  }
  return false;
}
