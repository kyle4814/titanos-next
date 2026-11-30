// Pure helpers for the partner referral earnings card. Numbers come only from the ledger the API returns; nothing is invented.
export type LedgerEntryView = { id: string; kind: string; amountCents: number; at?: number; source?: string | null; rateBps?: number; rateVersion?: string };
export type EarningsSummary = { commissions: number; earnedCents: number; clawedBackCents: number; availableCents: number; hasEarnings: boolean };

export function summariseEarnings(entries: LedgerEntryView[] | undefined | null, availableCents: number | undefined | null): EarningsSummary {
  const list = Array.isArray(entries) ? entries : [];
  const com = list.filter((e) => e.kind === "commission" && Number.isFinite(e.amountCents));
  const claw = list.filter((e) => e.kind === "clawback" && Number.isFinite(e.amountCents));
  const avail = Number.isFinite(availableCents as number) ? (availableCents as number) : 0;
  return {
    commissions: com.length,
    earnedCents: com.reduce((s, e) => s + e.amountCents, 0),
    clawedBackCents: claw.reduce((s, e) => s + Math.abs(e.amountCents), 0),
    availableCents: avail,
    hasEarnings: com.length > 0,
  };
}

export const NO_EARNINGS_TEXT = "Earnings appear here after your first referred client pays an invoice. Nothing is estimated or shown early.";
export const KIND_LABEL: Record<string, string> = { commission: "Commission", clawback: "Clawback", payout: "Payout", payout_reversal: "Payout reversed" };
export const kindLabel = (k: string) => KIND_LABEL[k] ?? k;
