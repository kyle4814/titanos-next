// Pure view helpers for the owner dashboard. Everything is computed from the real overview; nothing is invented.
import type { OwnerFinding, OwnerOverview, ProofState } from "@/lib/owner";
import { planLabel } from "@/lib/planNames";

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

// The five states, same map as ProofState in lib/owner.ts. Text label, long label for aria and detail, one icon name each.
export const PILL: Record<ProofState, { text: string; long: string; cls: string; icon: "check" | "rotate" | "eye" | "circle" | "help" }> = {
  PROVEN_FIXED: { text: "PROVEN FIXED", long: "Proven fixed by re-scan", cls: "pOk", icon: "check" },
  REGRESSED: { text: "FAULT RETURNED", long: "Fault returned", cls: "pBad", icon: "rotate" },
  OPEN: { text: "NOT FIXED YET", long: "Not fixed yet", cls: "pOpen", icon: "circle" },
  UNKNOWN: { text: "COULD NOT BE READ", long: "Could not be read", cls: "pUnk", icon: "help" },
  MONITORING: { text: "MONITORING", long: "Passing, watched", cls: "pWatch", icon: "eye" },
};

// Worst first: a returned fault is never buried.
export const STATE_ORDER: ProofState[] = ["REGRESSED", "OPEN", "UNKNOWN", "MONITORING", "PROVEN_FIXED"];
export const sortFindings = (f: OwnerFinding[]): OwnerFinding[] =>
  f.map((x, i) => ({ x, i })).sort((a, b) => STATE_ORDER.indexOf(a.x.state) - STATE_ORDER.indexOf(b.x.state) || a.i - b.i).map((r) => r.x);

export function countStates(f: OwnerFinding[]): { open: number; regressed: number; proven: number } {
  return { open: f.filter((x) => x.state === "OPEN").length, regressed: f.filter((x) => x.state === "REGRESSED").length, proven: f.filter((x) => x.state === "PROVEN_FIXED").length };
}

// Caption beside every figure we estimate rather than measure.
export const MODEL_TAG = "MODELLED";

// Hours given back is an estimate. With no scan on record and nothing counted we do not know it, so we never print a zero.
export function hoursValue(o: Pick<OwnerOverview, "hours" | "lastScan">): string | null {
  if (!o.lastScan && !o.hours.hours) return null;
  return `${o.hours.hours} hours`;
}

// Plan tier from the existing /billing response: the live subscription's product id, or the free scan.
export function planName(billing: { subscriptions?: { productId?: string; cancelledAt?: number }[] } | null, monitorActive: boolean): string {
  const live = billing?.subscriptions?.find((s) => s.productId && !s.cancelledAt);
  if (live?.productId) return planLabel(live.productId);
  if (!billing) return monitorActive ? "Stays-fixed monitor" : "Free scan";
  return "Free scan";
}
