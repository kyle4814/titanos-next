// GET /keys/:id/usage: one key's calls, credits spent, caps and last use, read from the existing credit ledger and the
// agent receipts (the same sources as keytrace.ts). No migration, nothing written. Scoped to the signed-in account:
// another account's key id is a 404, never a 403, so the route does not confirm that an id exists.
import { HttpError, type Deps } from "./service.ts";
import type { Account } from "./store.ts";
import { capsOf, dayStartOf, DAY_MS } from "./agent/caps.ts";

export const USAGE_DAYS = 7, RECEIPT_WINDOW = 1000;
export interface UsageDay { dayStart: number; calls: number; credits: number }
export interface KeyUsage {
  keyId: string; prefix: string | null; revoked: boolean; createdAt: number;
  capDaily: number; capTotal: number; spentToday: number; spentTotal: number; remainingToday: number; remainingTotal: number;
  calls: number; callsCapped: boolean; lastUsedAt: number | null; days: UsageDay[]; byTool: { tool: string; calls: number; credits: number }[];
  note: string;
}

export async function keyUsage(d: Deps, a: Account, keyId: string): Promise<KeyUsage> {
  const k = await d.store.keyById(keyId, a.id);
  if (!k || k.accountId !== a.id) throw new HttpError(404, "not_found");
  const now = d.now(), today = dayStartOf(now), caps = capsOf(k);
  const sp = await d.store.keySpend(k.id, today, a.id);
  const receipts = await d.store.receiptsForKey(k.id, RECEIPT_WINDOW, a.id); // newest first
  const ledger = (await d.store.creditEntries(a.id)).filter((e) => e.keyId === k.id);
  const days: UsageDay[] = [];
  for (let i = USAGE_DAYS - 1; i >= 0; i--) {
    const s = today - i * DAY_MS, e = s + DAY_MS;
    days.push({ dayStart: s, calls: receipts.filter((r) => r.at >= s && r.at < e).length, credits: 0 - ledger.filter((x) => x.at >= s && x.at < e).reduce((n, x) => n + x.delta, 0) });
  }
  const tools = new Map<string, { calls: number; credits: number }>();
  for (const r of receipts) { const t = tools.get(r.tool) ?? { calls: 0, credits: 0 }; t.calls++; t.credits += r.credits; tools.set(r.tool, t); }
  return {
    keyId: k.id, prefix: k.prefix ?? null, revoked: !!k.revokedAt, createdAt: k.createdAt, ...caps,
    spentToday: sp.day, spentTotal: sp.total, remainingToday: Math.max(0, caps.capDaily - sp.day), remainingTotal: Math.max(0, caps.capTotal - sp.total),
    calls: receipts.length, callsCapped: receipts.length >= RECEIPT_WINDOW, lastUsedAt: receipts.length ? receipts[0].at : null,
    days, byTool: [...tools].map(([tool, v]) => ({ tool, ...v })).sort((x, y) => y.calls - x.calls || x.tool.localeCompare(y.tool)),
    note: "Credits are 1 credit = AU$0.01 (example rate). Days are UTC days, the same days the daily cap uses.",
  };
}
