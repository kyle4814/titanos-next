// Pure model for the read only pro job board (/app/pro-board). No React, no imports: scripts/test_pro_board_page.mjs runs it directly.
// Shapes mirror portal-api/src/market/service.ts board(), myRank() and payouts().

export interface RawBoardJob { id?: unknown; domainMasked?: unknown; check?: unknown; severity?: unknown; tier?: unknown; payCents?: unknown; claimFeeCents?: unknown; postedAt?: unknown; note?: unknown }
export interface RawBoard { jobs?: unknown; onboarded?: unknown; activeClaims?: unknown }
export interface RawRank { display?: unknown; points?: unknown; tier?: unknown; provenFixes?: unknown; holding?: unknown; regressed?: unknown; abandoned?: unknown; holdRate?: unknown; note?: unknown }
export interface RawPayouts { paidCents?: unknown; pendingReviewCents?: unknown; waitingForProofCents?: unknown; frozenByDisputeCents?: unknown; paid?: unknown; rule?: unknown }

// The plan's example claim fee range (AU$29 to AU$149 a job). Shown only where the API gives no fee, and always labelled EXAMPLE.
export const EXAMPLE_FEE_RANGE = { minCents: 2900, maxCents: 14900 };
export const EXAMPLE_FEE_LABEL = "EXAMPLE: claim fees run from AU$29 to AU$149 a job";

// Tier is set from the owner's fix plan (small up to 20 minutes by hand, standard up to 60, large above that).
const EFFORT: Record<string, string> = { small: "About 20 minutes or less", standard: "Up to about an hour", large: "More than an hour" };
export const effortLabel = (tier: string) => EFFORT[tier] ?? "Not recorded yet";

export const aud = (cents: number) => `AU$${(cents / 100).toFixed(2).replace(/\.00$/, "")}`;
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);
const str = (v: unknown): string => (typeof v === "string" ? v : "");

export function formatDate(ms: number | null): string {
  if (ms === null) return "Not recorded yet";
  return new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Brisbane" }).format(new Date(ms)).replace(/\./g, "");
}

export interface JobCard {
  id: string; domainMasked: string; check: string; severity: "FAIL" | "WARN" | "UNKNOWN"; severityLabel: string;
  payLabel: string; feeLabel: string; feeIsExample: boolean; effort: string; postedLabel: string; proof: string;
}
export function mapJob(j: RawBoardJob): JobCard {
  const sev = j.severity === "FAIL" || j.severity === "WARN" ? j.severity : "UNKNOWN";
  const pay = num(j.payCents), fee = num(j.claimFeeCents);
  return {
    id: str(j.id), domainMasked: str(j.domainMasked) || "Hidden until claimed", check: str(j.check) || "Unknown control", severity: sev,
    severityLabel: sev === "FAIL" ? "FAILING" : sev === "WARN" ? "WARNING" : "NOT RATED",
    payLabel: pay === null ? "Not recorded yet" : aud(pay),
    feeLabel: fee === null ? `${aud(EXAMPLE_FEE_RANGE.minCents)} to ${aud(EXAMPLE_FEE_RANGE.maxCents)} (EXAMPLE)` : aud(fee),
    feeIsExample: fee === null, effort: effortLabel(str(j.tier)), postedLabel: formatDate(num(j.postedAt)),
    proof: "Hand-raised by the verified owner. Pay is released only after our re-scan shows the fault gone.",
  };
}

export interface BoardView { jobs: JobCard[]; onboarded: boolean; activeClaims: number; empty: boolean }
export function mapBoard(b: RawBoard | null | undefined): BoardView {
  const jobs = Array.isArray(b?.jobs) ? (b!.jobs as RawBoardJob[]).filter((j) => j && typeof j === "object").map(mapJob) : [];
  return { jobs, onboarded: b?.onboarded === true, activeClaims: num(b?.activeClaims) ?? 0, empty: jobs.length === 0 };
}

export interface RankCard { display: string; tier: string; points: string; provenFixes: string; holding: string; regressed: string; holdRate: string; note: string }
export function mapRank(r: RawRank | null | undefined): RankCard | null {
  if (!r) return null;
  const n = (v: unknown) => { const x = num(v); return x === null ? "Unknown" : String(x); };
  const hr = num(r.holdRate);
  return { display: str(r.display), tier: str(r.tier) || "Unranked", points: n(r.points), provenFixes: n(r.provenFixes), holding: n(r.holding), regressed: n(r.regressed),
    holdRate: hr === null ? "Not recorded yet" : `${hr}%`, note: str(r.note) };
}

export interface PayoutCard { paid: string; pendingReview: string; waitingForProof: string; frozen: string; rule: string; recent: { jobId: string; domain: string; amount: string }[] }
export function mapPayouts(p: RawPayouts | null | undefined): PayoutCard | null {
  if (!p) return null;
  const c = (v: unknown) => { const x = num(v); return x === null ? "Unknown" : aud(x); };
  const recent = Array.isArray(p.paid) ? (p.paid as any[]).filter((x) => x && typeof x === "object").map((x) => ({ jobId: str(x.jobId), domain: str(x.domain), amount: c(x.amountCents) })) : [];
  return { paid: c(p.paidCents), pendingReview: c(p.pendingReviewCents), waitingForProof: c(p.waitingForProofCents), frozen: c(p.frozenByDisputeCents), rule: str(p.rule), recent };
}

export type PageState =
  | { kind: "loading" } | { kind: "signed_out" } | { kind: "not_pro" } | { kind: "error"; code: string }
  | { kind: "ready"; board: BoardView; rank: RankCard | null; payouts: PayoutCard | null; partial: string[] };

export const NOT_PRO_TEXT = "This account is not a pro seat";
export const NOT_PRO_BODY = "The job board is for signed-in pro accounts. You can read how the pro seat works and join from the pro page.";
export const EMPTY_BOARD_TEXT = "No open jobs right now";
export const EMPTY_BOARD_BODY = "Jobs appear here when a verified owner hand-raises one. Nothing is shown until there is a real job.";
