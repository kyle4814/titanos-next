// Pure model for /app/findings: filtering, grouping and the one-tap action each card offers. No React, no network, so
// scripts/test_findings_page.mjs can run it. Wording of states comes from lib/owner.ts and is never firmer than the API's state.
import type { OwnerFindingRow, OwnerQuestRow, ProofState } from "@/lib/owner";

export type StateFilter = "all" | ProofState;
export const STATE_ORDER: ProofState[] = ["REGRESSED", "OPEN", "UNKNOWN", "MONITORING", "PROVEN_FIXED"];

export const PILL_TEXT: Record<ProofState, string> = {
  PROVEN_FIXED: "Proven fixed",
  REGRESSED: "Fault returned",
  OPEN: "Open",
  UNKNOWN: "Could not be read",
  MONITORING: "Monitoring",
};

export type CardAction = "auto" | "guide" | "none";
/** Which primary action a card offers. Auto only when the owner API says the quest is auto; never for a state nothing can be done about. */
export function actionFor(f: Pick<OwnerFindingRow, "state">, q: Pick<OwnerQuestRow, "kind"> | undefined): CardAction {
  if (f.state !== "OPEN" && f.state !== "REGRESSED") return "none";
  return q?.kind === "auto" ? "auto" : "guide";
}
/** Hire is an ask for any fault that still needs doing (open or returned). */
export const canHire = (f: Pick<OwnerFindingRow, "state">): boolean => f.state === "OPEN" || f.state === "REGRESSED";

export const questKey = (domainId: string, check: string) => `${domainId}:${check}`;
export function questIndex(open: OwnerQuestRow[]): Map<string, OwnerQuestRow> {
  const m = new Map<string, OwnerQuestRow>();
  for (const q of open) m.set(questKey(q.domainId, q.check), q);
  return m;
}

export function applyFilters(rows: OwnerFindingRow[], domainId: string, state: StateFilter): OwnerFindingRow[] {
  return rows.filter((f) => (domainId === "all" || f.domainId === domainId) && (state === "all" || f.state === state));
}

export function stateCounts(rows: OwnerFindingRow[]): Record<StateFilter, number> {
  const c: Record<string, number> = { all: rows.length };
  for (const s of STATE_ORDER) c[s] = rows.filter((f) => f.state === s).length;
  return c as Record<StateFilter, number>;
}

export function domainOptions(rows: OwnerFindingRow[], known: { id: string; domain: string }[] = []): { id: string; domain: string }[] {
  const m = new Map<string, string>();
  for (const d of known) m.set(d.id, d.domain);
  for (const f of rows) m.set(f.domainId, f.domain);
  return [...m].map(([id, domain]) => ({ id, domain })).sort((a, b) => a.domain.localeCompare(b.domain));
}

/** Empty list is "nothing scanned yet", not "no problems". Say which. */
export function emptyNote(total: number, filtered: number, anyScanned: boolean): string | null {
  if (filtered > 0) return null;
  if (total === 0) return anyScanned ? "No findings are stored for your domains. Run a scan from My Level to refresh." : "Nothing has been scanned yet, so there is nothing to show. A domain with no scan is not a clean domain.";
  return "No findings match these filters.";
}

export const HIRE_PROMISE = "This is an ask only. No price is agreed, nothing is charged and nothing on your domain changes. We reply by email.";
