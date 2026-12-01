// Pure model for the in-app notice area. Every notice is derived from something already stored:
// the domain event log (GET /app/domains/:id, last 30 events) and the purchases list (GET /billing).
// Nothing is invented and no notice is shown for a thing that did not happen.
export type NoticeKind = "fault" | "scan" | "report" | "payment";
export interface Notice { id: string; kind: NoticeKind; at: number; title: string; body: string; href?: string }
interface Ev { at: number; kind: string; detail: string; check?: string; scanId?: string }
interface Purchase { id?: string; productId?: string; paidAt?: number; amountCents?: number; status?: string; refundedCents?: number }

export const NOTICE_WINDOW_MS = 14 * 86_400_000;
export const NOTICE_MAX = 6;
const aud = (c: number) => `$${(c / 100).toFixed(2)} AUD`;
const prod = (p?: string) => (p ? p.replace(/[_-]+/g, " ").replace(/^./, (c) => c.toUpperCase()) : "your order");

export function buildNotices(events: Ev[] | undefined, billing: { purchases?: Purchase[] } | null | undefined, now: number): Notice[] {
  const out: Notice[] = [];
  const fresh = (at: number) => at > 0 && now - at <= NOTICE_WINDOW_MS && at <= now + 86_400_000;
  for (const e of events ?? []) {
    if (!fresh(e.at)) continue;
    if (e.kind === "regressed") out.push({ id: `ev:${e.at}:regressed:${e.check ?? ""}`, kind: "fault", at: e.at, title: `Fault returned${e.check ? `: ${e.check}` : ""}`, body: `${e.detail}. This was passing and a re-scan found it failing again.`, href: "/app" });
    else if (e.kind === "scan") out.push({ id: `ev:${e.at}:scan`, kind: "scan", at: e.at, title: "Scan finished", body: e.detail });
  }
  // A report is built from the latest stored scan, so one is ready as soon as that scan finished. Reports are not archived.
  const lastScan = (events ?? []).filter((e) => e.kind === "scan" && fresh(e.at)).sort((a, b) => b.at - a.at)[0];
  if (lastScan) out.push({ id: `ev:${lastScan.at}:report`, kind: "report", at: lastScan.at, title: "Report ready", body: "A report for this scan is ready to open. It is built from the latest scan, not saved as a copy.", href: "/app" });
  for (const p of billing?.purchases ?? []) {
    if (p.status !== "paid" || !p.paidAt || !fresh(p.paidAt) || typeof p.amountCents !== "number") continue;
    out.push({ id: `pay:${p.id ?? p.paidAt}`, kind: "payment", at: p.paidAt, title: "Payment received", body: `${aud(p.amountCents)} for ${prod(p.productId)}.`, href: "/app/billing" });
  }
  return out.sort((a, b) => b.at - a.at || a.id.localeCompare(b.id)).slice(0, NOTICE_MAX);
}
