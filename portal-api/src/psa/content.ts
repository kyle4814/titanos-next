// Ticket wording. Plain English for a technician reading a queue; no hype, no dashes in the prose. The proof link is the only
// customer-specific URL and is the one the app already shows. Pure functions: golden-tested.
import type { PsaEvent, PsaMapping, PsaTarget, Severity, TicketDraft } from "./types.ts";

const CHECKS: Record<string, { name: string; fix: string }> = {
  spf: { name: "SPF record", fix: "Publish one SPF record that lists only the services that send mail for this domain and ends in ~all or -all." },
  dkim: { name: "DKIM signing", fix: "Turn on DKIM signing in the mail service and publish its selector record in DNS." },
  dmarc: { name: "DMARC policy", fix: "Publish a DMARC record, start at p=none with reporting, then move to quarantine and reject once the reports are clean." },
  mx: { name: "MX records", fix: "Check the MX records point at the mail service this business actually uses." },
  mta_sts: { name: "MTA-STS", fix: "Publish an MTA-STS policy so other mail servers must use encrypted delivery." },
  tls_rpt: { name: "TLS reporting", fix: "Publish a TLS-RPT record so delivery failures are reported." },
  bimi: { name: "BIMI", fix: "Optional: publish a BIMI record once DMARC is at quarantine or reject." },
};
export const checkName = (c: string) => CHECKS[c.toLowerCase()]?.name ?? c;
export const SEVERITIES: Severity[] = ["critical", "high", "medium", "low"];
export const asSeverity = (v: unknown): Severity => (SEVERITIES as string[]).includes(String(v).toLowerCase()) ? (String(v).toLowerCase() as Severity) : "medium";
// Anything read from a customer's DNS ends up in these strings (an SPF record is quoted back in `detail`). HaloPSA and other desks render ticket text as HTML,
// so angle brackets are replaced before the text leaves us: a record can never plant markup in an MSP's ticket queue (rev-sec). Legitimate SPF, DKIM and DMARC text has none.
const str = (v: unknown, max = 600) => (typeof v === "string" ? v : v == null ? "" : String(v)).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/[<>]/g, " ").slice(0, max);
export const findingIdOf = (e: PsaEvent): string => str(e.data?.finding_id, 200);
export const domainOf = (e: PsaEvent): string => str(e.domain?.name, 253).toLowerCase();

export function targetFor(m: PsaMapping, domain: string, tenantId?: string | null): PsaTarget | null {
  const t = m.domains[domain] ?? m.domains["*"];
  if (!t) return null;
  if (t.tenantId && t.tenantId !== (tenantId ?? "")) return null;   // a client's mapping never serves another client's event
  return t;
}

export function buildDraft(e: PsaEvent, m: PsaMapping): TicketDraft | null {
  const domain = domainOf(e), findingId = findingIdOf(e);
  if (!domain || !findingId) return null;
  const target = targetFor(m, domain, e.tenant_id);
  if (!target) return null;
  const check = str(e.data.check, 60) || "check";
  const sev = asSeverity(e.data.severity);
  const info = CHECKS[check.toLowerCase()];
  const lines = [
    `TITANOS found a problem with ${info?.name ?? check} on ${domain}.`,
    "",
    `Severity: ${sev}`,
    str(e.data.detail) ? `What we saw: ${str(e.data.detail)}` : "",
    `How to fix it: ${info?.fix ?? "Open the proof link for the exact records and the suggested change."}`,
    e.data.fix_available ? `TITANOS can apply this fix with one tap (${str(e.data.fix_kind, 20) || "guided"}).` : "",
    str(e.data.proof_url, 500) ? `Proof: ${str(e.data.proof_url, 500)}` : "",
    "",
    `Reference: ${findingId}. This ticket was opened by TITANOS and will get a note when the fix is proven.`,
  ].filter((x, i, a) => x !== "" || (i > 0 && a[i - 1] !== ""));
  return { title: `[TITANOS] ${info?.name ?? check} on ${domain} (${sev})`.slice(0, 200), body: lines.join("\n"), priorityId: m.priorityMap[sev] ?? "", severity: sev, target, findingId, domain };
}

export function fixedNote(e: PsaEvent): string {
  const p = (e.data.proof ?? {}) as Record<string, unknown>;
  const mins = Number(e.data.minutes_given_back);
  return [`TITANOS re-scanned ${domainOf(e)} and ${checkName(str(e.data.check, 60) || "the check")} now passes.`, str(p.detail) ? `Proof: ${str(p.detail)}` : "", str(p.at) ? `Checked at: ${str(p.at, 40)}` : "", Number.isFinite(mins) && mins > 0 ? `Time given back: about ${Math.round(mins)} minutes.` : ""].filter(Boolean).join("\n");
}
export function regressedNote(e: PsaEvent): string {
  const eps = Number(e.data.episodes);
  return [`TITANOS found ${checkName(str(e.data.check, 60) || "the check")} failing again on ${domainOf(e)}.`, str(e.data.detail) ? `What we saw: ${str(e.data.detail)}` : "", Number.isFinite(eps) && eps > 1 ? `This is episode ${eps} for this finding.` : ""].filter(Boolean).join("\n");
}
