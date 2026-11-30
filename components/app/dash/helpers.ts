// Pure view helpers for the owner dashboard. Everything is computed from the real overview; nothing is invented.
import type { OwnerOverview, ProofState } from "@/lib/owner";

export const when = (t: number) => new Date(t).toISOString().slice(0, 16).replace("T", " ") + " UTC";

export function ago(at: number, now: number): string {
  const d = Math.floor((now - at) / 86400000);
  if (d <= 0) return "today";
  return d === 1 ? "1 day ago" : `${d} days ago`;
}

// Points earned versus points earned plus points still on the open quests. Both are real figures from the overview.
export function xpProgress(o: Pick<OwnerOverview, "xp" | "quests">): { have: number; total: number; pct: number } {
  const open = o.quests.open.reduce((s, q) => s + q.xp, 0);
  const total = o.xp + open;
  return { have: o.xp, total, pct: total > 0 ? Math.min(100, Math.round((o.xp / total) * 100)) : 0 };
}

export const PILL: Record<ProofState, { text: string; cls: string }> = {
  PROVEN_FIXED: { text: "PROVEN FIXED", cls: "pOk" },
  REGRESSED: { text: "FAULT RETURNED", cls: "pBad" },
  OPEN: { text: "NOT FIXED YET", cls: "pOpen" },
  UNKNOWN: { text: "COULD NOT BE READ", cls: "pUnk" },
  MONITORING: { text: "MONITORING", cls: "pWatch" },
};

// Plan tier from the existing /billing response: the live subscription's product id, or the free scan.
export function planName(billing: { subscriptions?: { productId?: string; cancelledAt?: number }[] } | null, monitorActive: boolean): string {
  const live = billing?.subscriptions?.find((s) => s.productId && !s.cancelledAt);
  if (live?.productId) return live.productId.replace(/[_-]+/g, " ").replace(/^./, (c) => c.toUpperCase());
  if (!billing) return monitorActive ? "Stays-fixed monitor" : "Free scan";
  return "Free scan";
}
