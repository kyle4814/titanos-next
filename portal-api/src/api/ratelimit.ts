// Per-principal request limiter for /v1: a fixed 60 s window per (principal, class). It lives in the isolate's memory, so each Worker
// instance counts alone (the honest limit of a Worker with no shared counter). The shared line is the Workers Rate Limiting binding or a
// D1 bucket, both of which need a deploy or a migration (GATE5) and are listed as "left". Fails closed: a limiter fault is a 503.
export type RateClass = "read" | "write" | "scan" | "export";
export const RATE_LIMITS: Record<RateClass, number> = { read: 600, write: 60, scan: 10, export: 6 };
export const WINDOW_MS = 60_000;
export interface RateResult { limit: number; remaining: number; resetSec: number; allowed: boolean }

const buckets = new Map<string, { start: number; n: number }>();
export function resetRateLimits(): void { buckets.clear(); }
export function take(who: string, cls: RateClass, now: number, limits: Record<RateClass, number> = RATE_LIMITS): RateResult {
  const k = `${who}|${cls}`, limit = limits[cls];
  let b = buckets.get(k);
  if (!b || now - b.start >= WINDOW_MS) {
    if (buckets.size > 5000) for (const [kk, v] of buckets) if (now - v.start >= WINDOW_MS) buckets.delete(kk);   // bounded memory
    b = { start: now, n: 0 }; buckets.set(k, b);
  }
  const resetSec = Math.max(1, Math.ceil((b.start + WINDOW_MS - now) / 1000));
  if (b.n >= limit) return { limit, remaining: 0, resetSec, allowed: false };
  b.n++;
  return { limit, remaining: limit - b.n, resetSec, allowed: true };
}
export function peek(who: string, cls: RateClass, now: number, limits: Record<RateClass, number> = RATE_LIMITS): RateResult {
  const b = buckets.get(`${who}|${cls}`), limit = limits[cls];
  if (!b || now - b.start >= WINDOW_MS) return { limit, remaining: limit, resetSec: 60, allowed: true };
  return { limit, remaining: Math.max(0, limit - b.n), resetSec: Math.max(1, Math.ceil((b.start + WINDOW_MS - now) / 1000)), allowed: b.n < limit };
}
