// The public event catalogue for outbound webhooks (docs/INTEGRATIONS_ARCHITECTURE.md section 2.4). Honesty rule: `emitted` says
// whether anything in the product fires this event TODAY. Only the events this layer itself raises are emitted; the rest are
// PLANNED until the event spine hooks the owner engine and the Stripe handler. The console shows that status as it is.
export const API_VERSION = "2026-12-01";
export interface EventSpec { type: string; summary: string; data: string[]; emitted: boolean }
const P = (type: string, summary: string, data: string[]): EventSpec => ({ type, summary, data, emitted: false });
export const EVENT_CATALOGUE: EventSpec[] = [
  P("domain.added", "A domain was added to the account.", ["domain", "verified_at"]),
  P("domain.verified", "DNS ownership of a domain was proven.", ["domain", "verified_at"]),
  P("domain.removed", "A domain was removed.", ["domain"]),
  P("scan.completed", "A manual or monitor scan finished.", ["scan_id", "cause", "grade", "score", "counts", "duration_ms"]),
  P("scan.failed", "A scan could not read DNS.", ["scan_id", "cause", "reason"]),
  P("finding.opened", "A check turned FAIL or WARN with no open episode.", ["finding_id", "check", "severity", "detail", "fix_available", "fix_kind", "proof_url"]),
  P("finding.fixed", "A re-scan shows PASS after being open.", ["finding_id", "check", "proof", "minutes_given_back"]),
  P("finding.regressed", "A proven finding failed again.", ["finding_id", "check", "detail", "episodes"]),
  P("fix.applied", "A one-tap fix was applied.", ["fix_id", "check", "edits", "result"]),
  P("fix.rolled_back", "A fix was rolled back automatically.", ["fix_id", "check", "result"]),
  P("fix.undone", "A fix was undone by the owner.", ["fix_id", "check", "result"]),
  P("fix.refused", "A fix was refused before any change was made.", ["fix_id", "check", "reason"]),
  P("report.ready", "A report was generated.", ["report_id", "formats", "url", "grade"]),
  P("badge.earned", "A domain earned a badge.", ["level", "name", "reason"]),
  P("badge.lost", "A domain lost a badge.", ["level", "name", "reason"]),
  P("level.changed", "A domain level moved.", ["level", "name", "reason"]),
  P("monitor.enabled", "Monitoring was switched on.", ["interval_ms"]),
  P("monitor.disabled", "Monitoring was switched off.", ["interval_ms"]),
  P("dns.change.proposed", "A DNS change was proposed.", ["plan_hash", "names", "provider"]),
  P("dns.change.applied", "A DNS change was applied.", ["plan_hash", "names", "provider"]),
  P("dns.change.reverted", "A DNS change was reverted.", ["plan_hash", "names", "provider"]),
  P("billing.subscription.created", "A subscription started.", ["subscription_id", "product", "amount_cents"]),
  P("billing.subscription.cancelled", "A subscription was cancelled.", ["subscription_id", "product"]),
  P("billing.payment.succeeded", "A payment succeeded (AUD cents).", ["payment_id", "amount_cents"]),
  P("billing.payment.failed", "A payment failed (AUD cents).", ["payment_id", "amount_cents"]),
  P("billing.invoice.created", "An invoice was created (AUD cents).", ["invoice_id", "amount_cents"]),
  P("billing.refund.issued", "A refund was issued (AUD cents).", ["refund_id", "amount_cents"]),
  P("key.created", "An API key was created (id only, never the secret).", ["key_id", "prefix", "scopes"]),
  P("key.revoked", "An API key was revoked.", ["key_id"]),
  { type: "webhook.endpoint.disabled", summary: "One of your webhook endpoints was switched off after five days of failures or a 410 Gone answer.", data: ["endpoint_id", "reason"], emitted: true },
  P("integration.connection.failed", "An integration connection failed its health check.", ["connection_id", "kind", "reason"]),
  P("import.completed", "A data import finished.", ["import_id", "counts"]),
  P("export.ready", "A data export is ready.", ["export_id"]),
];
// The signed ping sent by "send test". Never part of the subscribable catalogue.
export const TEST_EVENT = "webhook.test";
export const EVENT_TYPES = EVENT_CATALOGUE.map((e) => e.type);
const KNOWN = new Set(EVENT_TYPES);
export const isKnownEvent = (t: string) => KNOWN.has(t) || t === TEST_EVENT;
const PATTERN_RE = /^[a-z_]+(\.[a-z_]+)*\.\*$/;
// A subscription entry is "*", an exact catalogue type, or "prefix.*" where the prefix matches at least one catalogue type.
export function validEventFilter(entry: unknown): entry is string {
  if (typeof entry !== "string" || entry.length > 64) return false;
  if (entry === "*" || KNOWN.has(entry)) return true;
  if (!PATTERN_RE.test(entry)) return false;
  const prefix = entry.slice(0, -2);
  return EVENT_TYPES.some((t) => t.startsWith(prefix + "."));
}
export function matchesEvent(filter: string[], type: string): boolean {
  if (type === TEST_EVENT) return false;   // the test ping goes to the endpoint it was asked for, never by subscription
  for (const f of filter) {
    if (f === "*" || f === type) return true;
    if (f.endsWith(".*") && type.startsWith(f.slice(0, -1))) return true;
  }
  return false;
}
