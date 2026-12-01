// Pure logic for the Stripe return states on /app/billing. Stripe sends the buyer to /app/billing?done=<purchaseId>
// (see portal-api/src/service.ts) or /app/billing?cancelled=1. Never claims money landed until the purchase reads paid.
export interface ReturnPurchase { id: string; productId: string; amountCents: number; status: string; paidAt?: number }
export type ReturnState =
  | { kind: "none" }
  | { kind: "cancelled" }
  | { kind: "paid"; purchaseId: string; purchase: ReturnPurchase }
  | { kind: "processing"; purchaseId: string; waiting: boolean; purchase?: ReturnPurchase };

export const POLL_MS = 3000;
export const POLL_MAX = 8;
const ID = /^[A-Za-z0-9_-]{1,80}$/;

export function parseReturn(search: string): { done?: string; cancelled: boolean } {
  const q = new URLSearchParams(search);
  const d = q.get("done");
  return { done: d && ID.test(d) ? d : undefined, cancelled: q.get("cancelled") === "1" && !d };
}

// attempts = how many /billing reads have finished since arriving. waiting = still within the polling window.
export function returnState(r: { done?: string; cancelled: boolean }, purchases: ReturnPurchase[] | null, attempts: number): ReturnState {
  if (r.cancelled) return { kind: "cancelled" };
  if (!r.done) return { kind: "none" };
  const p = purchases?.find((x) => x.id === r.done);
  if (p && (p.status === "paid" || p.status === "refunded")) return { kind: "paid", purchaseId: r.done, purchase: p };
  return { kind: "processing", purchaseId: r.done, waiting: attempts < POLL_MAX, purchase: p };
}
