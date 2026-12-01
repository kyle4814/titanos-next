// Pure helpers for /app/autofix. No network, no model calls. Copy rule: Australian English, no dashes, calm.
import type { OwnerOverview, OwnerQuestRow } from "@/lib/owner";

// What each auto fix changes, in plain words. Only checks the engine can auto fix appear here (SPF, DMARC).
export const FIX_EXPLAINER: Record<string, { what: string; touches: string }> = {
  SPF: {
    what: "Publishes or corrects the record that lists which services may send email as your domain.",
    touches: "One TXT record in your DNS. Nothing on your website, mailboxes or email provider is touched.",
  },
  DMARC: {
    what: "Publishes or corrects the record that tells other mail systems what to do with email that fails the sender checks.",
    touches: "One TXT record in your DNS. Nothing on your website, mailboxes or email provider is touched.",
  },
};
export const GENERIC_EXPLAINER = { what: "Changes a DNS record for this check.", touches: "DNS records only." };
export const explain = (check: string) => FIX_EXPLAINER[check] ?? GENERIC_EXPLAINER;

export const UNDO_NOTE = "Undo puts back the exact records we replaced. If the records were changed by someone else after our fix, we leave them alone and tell you.";
export const HOW_IT_WORKS = "Every fix is checked by a re-scan straight after. If the re-scan does not show an improvement, we undo it ourselves.";

// Open items we can fix with one tap: auto kind, not already proven.
export const fixable = (open: OwnerQuestRow[], domainId: string) => open.filter((q) => q.domainId === domainId && q.kind === "auto" && q.reversible && (q.state === "OPEN" || q.state === "REGRESSED"));
export const needsYou = (open: OwnerQuestRow[], domainId: string) => open.filter((q) => q.domainId === domainId && q.kind !== "auto");

const HISTORY_KINDS: Record<string, string> = {
  fix_applied: "Change applied",
  fix_rolled_back: "Rolled back automatically",
  fix_undone: "Undone by you",
  fix_refused: "Not applied",
};
export interface HistoryRow { at: number; label: string; check: string; detail: string }
export const historyRows = (events: OwnerOverview["events"] & { check?: string }[]): HistoryRow[] =>
  (events as { at: number; kind: string; detail: string; check?: string }[]).filter((e) => e.kind in HISTORY_KINDS).map((e) => ({ at: e.at, label: HISTORY_KINDS[e.kind], check: e.check ?? "", detail: e.detail }));

// Fixes made from this browser, so a tap on undo has the fix id. The server never lists fix ids, so this is the only source: the page says so.
export interface MadeFix { fixId: string; domainId: string; check: string; at: number; summary: string; undone: boolean }
const KEY = "titanos:autofix:made";
export const loadMade = (): MadeFix[] => { try { const v = JSON.parse(window.localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
export const saveMade = (list: MadeFix[]) => { try { window.localStorage.setItem(KEY, JSON.stringify(list.slice(-50))); } catch { /* storage blocked: undo is simply not offered */ } };
export const markUndone = (list: MadeFix[], fixId: string, domainId: string) => list.map((m) => (m.fixId === fixId && m.domainId === domainId ? { ...m, undone: true } : m));
export const addMade = (list: MadeFix[], m: MadeFix) => [...list.filter((x) => !(x.fixId === m.fixId && x.domainId === m.domainId)), m];

export interface PlanEdit { name: string; before: string[]; after: string[] }
