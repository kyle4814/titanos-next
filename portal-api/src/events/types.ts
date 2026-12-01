// The public event contract (docs/INTEGRATIONS_ARCHITECTURE.md section 2.4). The catalogue below is the ONLY list of types that may ever be
// emitted; emit() refuses anything else, and test/events_catalogue.test.ts pins both directions (emitted subset of catalogue, fixtures cover EMITTED).
export const API_VERSION = "2026-12-01";
export const MAX_DATA_BYTES = 60_000;       // under the 65,536 CHECK in 0032, leaving room for the envelope
export const RETENTION_MS = 400 * 86_400_000;

export const EVENT_TYPES = [
  "domain.added", "domain.verified", "domain.removed",
  "scan.completed", "scan.failed",
  "finding.opened", "finding.fixed", "finding.regressed",
  "fix.applied", "fix.rolled_back", "fix.undone", "fix.refused",
  "report.ready",
  "badge.earned", "badge.lost", "level.changed",
  "monitor.enabled", "monitor.disabled",
  "dns.change.proposed", "dns.change.applied", "dns.change.reverted",
  "billing.subscription.created", "billing.subscription.cancelled", "billing.payment.succeeded", "billing.payment.failed", "billing.invoice.created", "billing.refund.issued",
  "key.created", "key.revoked", "webhook.endpoint.disabled", "integration.connection.failed",
  "import.completed", "export.ready",
] as const;
export type EventType = (typeof EVENT_TYPES)[number];

// What THIS lane's code paths emit today. Other lanes (dns, keys, webhooks, import/export) emit the rest through the same emit() and add their
// own types here when they land; until then those types are catalogue-only and the catalogue may not claim them as working.
export const EMITTED: readonly EventType[] = [
  "domain.added", "domain.verified",
  "scan.completed", "finding.opened", "finding.fixed", "finding.regressed",
  "fix.applied", "fix.rolled_back", "fix.undone", "fix.refused",
  "report.ready", "badge.earned", "badge.lost", "level.changed", "monitor.enabled", "monitor.disabled",
  "billing.subscription.created", "billing.subscription.cancelled", "billing.payment.succeeded", "billing.payment.failed", "billing.invoice.created", "billing.refund.issued",
];

export interface NewEvent { id: string; accountId: string; tenantId?: string; domainId?: string; domain?: string; type: EventType; occurredAt: number; data: Record<string, unknown> }
export interface EventRow extends NewEvent { seq: number; apiVersion: string }
// The public envelope a consumer sees: {id, type, api_version, created, account_id, tenant_id?, domain?: {id, name}, data, seq}.
export function envelope(e: EventRow) {
  return { id: e.id, type: e.type, api_version: e.apiVersion, created: new Date(e.occurredAt).toISOString(), account_id: e.accountId, ...(e.tenantId ? { tenant_id: e.tenantId } : {}), ...(e.domainId ? { domain: { id: e.domainId, name: e.domain ?? "" } } : {}), data: e.data, seq: e.seq };
}
export const isBilling = (t: string) => t.startsWith("billing.");
