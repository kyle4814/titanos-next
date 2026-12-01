// Pure helpers for /app/hours-ledger. No fetching, no React, no model calls. Types only from lib, so a node test can import this file.
import type { LedgerEntry, ReverseReason } from "../../../lib/hoursledger.ts";

export const REASON_LABEL: Record<ReverseReason, string> = {
  fault_returned: "FAULT RETURNED",
  undone: "UNDONE",
  rolled_back: "ROLLED BACK",
};
export const REASON_TEXT: Record<ReverseReason, string> = {
  fault_returned: "The fault returned after a re-scan proved it fixed, so it stopped counting.",
  undone: "You undid this fix, so it stopped counting.",
  rolled_back: "The re-scan did not show an improvement, so the change was rolled back and nothing counts.",
};
export const MODELLED_NOTE = "MODELLED: every figure on this page is an estimate of time, by hand against with a ready-made plan. It is never money received.";
export const EMPTY_TEXT = "Nothing counted yet. A row appears here only after a re-scan proves a fix. No scan yet means no rows, not a clean result.";
export const NOT_BUILT_TEXT = "The ledger could not be loaded. Nothing on this page has been invented to fill the gap.";

/** "95 min" or "1 h 35 min" (minutes are whole numbers from the constants table). */
export function minutesText(m: number): string {
  const n = Math.max(0, Math.round(m));
  if (n < 60) return `${n} min`;
  const h = Math.floor(n / 60), r = n % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}
export const hoursText = (h: number) => `${h} ${h === 1 ? "hour" : "hours"}`;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** 12 Nov 2026, Australian east coast time (Brisbane, no daylight saving: UTC plus 10). Null stays null: unknown is never invented. */
export function dateText(at: number | null | undefined): string | null {
  if (at === null || at === undefined || !Number.isFinite(at)) return null;
  const d = new Date(at + 10 * 3_600_000);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export const splitEntries = (rows: LedgerEntry[]) => ({
  counted: rows.filter((r) => r.kind === "counted"),
  reversed: rows.filter((r) => r.kind === "reversed"),
});
/** Sum of the counted rows. Used to cross-check the API total on screen: if they ever differ the page says so rather than hiding it. */
export const countedSum = (rows: LedgerEntry[]) => rows.reduce((a, r) => a + (r.kind === "counted" ? r.countedMinutes : 0), 0);
export const modelledLine = (r: Pick<LedgerEntry, "minutesByHand" | "minutesWithPlan" | "modelledMinutes">) =>
  `${minutesText(r.minutesByHand)} by hand, ${minutesText(r.minutesWithPlan)} with the plan, ${minutesText(r.modelledMinutes)} given back (MODELLED)`;
export const reversedLine = (r: Pick<LedgerEntry, "modelledMinutes">) => `Not counted. ${minutesText(r.modelledMinutes)} (MODELLED) would have been given back.`;
export const filterDomain = (rows: LedgerEntry[], domainId: string) => (domainId === "all" ? rows : rows.filter((r) => r.domainId === domainId));
