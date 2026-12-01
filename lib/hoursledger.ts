// Browser client for the hours-given-back ledger (GET /app/hours-ledger). Read only, no model call.
import { call, type Api } from "@/lib/portal";

export type LedgerKind = "counted" | "reversed";
export type ReverseReason = "fault_returned" | "undone" | "rolled_back";
export interface LedgerEntry {
  id: string; domainId: string; domain: string; check: string; title: string; kind: LedgerKind; reason: ReverseReason | null;
  minutesByHand: number; minutesWithPlan: number; modelledMinutes: number; countedMinutes: number; at: number | null; note: string;
}
export interface LedgerDomain { domainId: string; domain: string; minutes: number; hours: number; counted: number; reversed: number }
export interface HoursLedger { modelled: true; label: string; floor: string; total: { minutes: number; hours: number }; domains: LedgerDomain[]; entries: LedgerEntry[] }

export const getHoursLedger = (api: Api): Promise<HoursLedger> => call(api, "GET", "/app/hours-ledger");
