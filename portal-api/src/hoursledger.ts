// Hours-given-back ledger (GET /app/hours-ledger). Derived from the stored owner state only: no scan runs, no network call, no model call,
// no migration. The counted rows are exactly the findings hoursGivenBack() counts (PROVEN_FIXED and credited), so the ledger total always
// equals the overview figure. Reversed rows (undone or rolled-back fixes, faults that returned) are listed but add nothing to the total.
// Every figure is MODELLED: the minutes are the by-hand and with-plan constants from lib/guestscan/fixes.ts, stored on each finding.
import { HttpError, type Deps } from "./service.ts";
import type { Account } from "./store.ts";
import { loadOrInit, provenMinutes, type Ctx, type DomainState, type FindingRec } from "./owner/engine.ts";
import { fixFor } from "../../lib/guestscan/fixes.ts";

export type ReverseReason = "fault_returned" | "undone" | "rolled_back";
export interface LedgerEntry {
  id: string; domainId: string; domain: string; check: string; title: string; kind: string /* "counted" | "reversed" (plain string: the migration lint reads exported unions as D1 CHECK sets, and this has no table) */; reason: ReverseReason | null;
  minutesByHand: number; minutesWithPlan: number;
  /** Modelled saving for this fix: by hand minus with plan. Shown on a reversed row as what is no longer counted. */
  modelledMinutes: number;
  /** What this row adds to the total: modelledMinutes for a counted row, 0 for a reversed row. */
  countedMinutes: number;
  at: number | null; note: string;
}
export interface LedgerDomain { domainId: string; domain: string; minutes: number; hours: number; counted: number; reversed: number }

export const LEDGER_LABEL = "MODELLED estimate: time by hand against time with a ready-made plan, never money received.";
export const LEDGER_FLOOR = "Only fixes the latest re-scan shows as passing are counted. An undone fix or a returned fault is listed as reversed and adds nothing.";
const hoursOf = (m: number) => Math.round((m / 60) * 10) / 10;

const titleOf = (f: FindingRec, domain: string) => fixFor({ check: f.check, status: f.status === "PASS" ? "FAIL" : (f.status as "WARN"), detail: f.detail, fix: f.fix || "x" }, domain)?.title ?? f.check;
const ctxOf = (d: Deps): Ctx => {
  if (!d.owner) throw new HttpError(503, "owner_seat_unavailable");
  return { store: d.owner.store, doh: d.owner.doh, zones: d.owner.zones, now: d.now };
};

/** Pure: one domain's ledger rows from its stored state. */
export function entriesOf(s: DomainState): LedgerEntry[] {
  const out: LedgerEntry[] = [];
  const row = (f: FindingRec, id: string, kind: "counted" | "reversed", reason: ReverseReason | null, at: number | null, note: string): LedgerEntry => {
    const modelled = f.minutesByHand - f.minutesWithPlan;
    return { id, domainId: s.domainId, domain: s.domain, check: f.check, title: titleOf(f, s.domain), kind, reason, minutesByHand: f.minutesByHand, minutesWithPlan: f.minutesWithPlan, modelledMinutes: modelled, countedMinutes: kind === "counted" ? modelled : 0, at, note };
  };
  for (const f of Object.values(s.findings)) {
    if (f.state === "PROVEN_FIXED" && f.credited) out.push(row(f, `${s.domainId}:${f.check}`, "counted", null, f.provenAt ?? null, f.proof ? `Proven by re-scan ${f.proof.scanId}.` : "Proven by re-scan."));
    else if (f.state === "REGRESSED" && f.credited) out.push(row(f, `${s.domainId}:${f.check}:returned`, "reversed", "fault_returned", f.regressedAt ?? null, "The fault returned after it was proven fixed, so this no longer counts."));
  }
  for (const x of s.fixes) {
    if (x.status !== "undone" && x.status !== "rolled_back") continue;
    const f = s.findings[x.check]; if (!f) continue;
    const at = [...s.events].reverse().find((e) => e.check === x.check && e.kind === (x.status === "undone" ? "fix_undone" : "fix_rolled_back"))?.at ?? null;
    out.push(row(f, `${s.domainId}:${x.check}:${x.id}`, "reversed", x.status === "undone" ? "undone" : "rolled_back", at, x.status === "undone" ? "You undid this fix, so it no longer counts." : "The re-scan did not show an improvement, so the change was rolled back and nothing counts."));
  }
  return out;
}

export async function getHoursLedger(d: Deps, a: Account) {
  const c = ctxOf(d);
  const entries: LedgerEntry[] = [], domains: LedgerDomain[] = [];
  let minutes = 0;
  for (const row of (await d.store.domainsFor(a.id)).filter((x) => x.verifiedAt)) {
    const s = (await c.store.get(row.id)) ?? (await loadOrInit(c, row.id, row.domain, a.id, true));
    if (s.accountId !== a.id) continue;
    const e = entriesOf(s), m = provenMinutes(s);
    entries.push(...e); minutes += m;
    domains.push({ domainId: s.domainId, domain: s.domain, minutes: m, hours: hoursOf(m), counted: e.filter((x) => x.kind === "counted").length, reversed: e.filter((x) => x.kind === "reversed").length });
  }
  entries.sort((x, y) => (x.kind === y.kind ? 0 : x.kind === "counted" ? -1 : 1) || (y.at ?? 0) - (x.at ?? 0) || x.domain.localeCompare(y.domain) || x.check.localeCompare(y.check));
  return { modelled: true as const, label: LEDGER_LABEL, floor: LEDGER_FLOOR, total: { minutes, hours: hoursOf(minutes) }, domains, entries };
}
