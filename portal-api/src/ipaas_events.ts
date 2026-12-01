// The event types the iPaaS packages (integrations/zapier, make, n8n, power-automate) offer as triggers, with one sample payload each.
// Source of truth for the generator is integrations/_source/events.json, which test/ipaas.test.ts pins byte-for-byte to this list, and,
// when the webhooks layer is present (src/webhooks/catalogue.ts), pins the type list and the emitted flags to that catalogue too.
// Honesty: `emitted` is whether anything in the product fires the event today. A trigger for an event that is not emitted is generated hidden or
// labelled "not firing yet", never offered as working.
export const IPAAS_API_VERSION = "2026-12-01";
export type IpaasEvent = { type: string; summary: string; emitted: boolean; scope: "domain" | "account"; data: Record<string, unknown> };
const D = "example.com.au";
const dom = (type: string, summary: string, data: Record<string, unknown>, emitted = false): IpaasEvent => ({ type, summary, emitted, scope: "domain", data });
const acc = (type: string, summary: string, data: Record<string, unknown>, emitted = false): IpaasEvent => ({ type, summary, emitted, scope: "account", data });
export const IPAAS_EVENTS: IpaasEvent[] = [
  dom("domain.added", "A domain was added to the account.", { domain: D, verified_at: null }),
  dom("domain.verified", "DNS ownership of a domain was proven.", { domain: D, verified_at: "2026-12-01T00:00:00.000Z" }),
  dom("domain.removed", "A domain was removed.", { domain: D }),
  dom("scan.completed", "A manual or monitor scan finished.", { scan_id: "scn_sample", cause: "monitor", grade: "B", score: 82, counts: { OPEN: 2, PROVEN_FIXED: 5, REGRESSED: 0 }, duration_ms: 640 }),
  dom("scan.failed", "A scan could not read DNS.", { scan_id: "scn_sample", cause: "monitor", reason: "dns_lookup_failed" }),
  dom("finding.opened", "A check turned FAIL or WARN with no open episode.", { finding_id: "fnd_dom_sample_SPF", check: "SPF", severity: "high", detail: "The SPF record ends in +all, so anyone can send as this domain.", fix_available: true, fix_kind: "auto", proof_url: "https://titanos.tech/app/domains" }),
  dom("finding.fixed", "A re-scan shows PASS after being open.", { finding_id: "fnd_dom_sample_SPF", check: "SPF", proof: { scan_id: "scn_sample", at: "2026-12-01T00:00:00.000Z", detail: "SPF now ends in -all." }, minutes_given_back: 45 }),
  dom("finding.regressed", "A proven finding failed again.", { finding_id: "fnd_dom_sample_SPF", check: "SPF", detail: "The SPF record changed to ~all.", episodes: 2 }),
  dom("fix.applied", "A one-tap fix was applied.", { fix_id: "fix_sample", check: "SPF", edits: [{ name: D, kind: "TXT", before: "v=spf1 +all", after: "v=spf1 include:_spf.google.com -all" }], result: "applied" }),
  dom("fix.rolled_back", "A fix was rolled back automatically.", { fix_id: "fix_sample", check: "SPF", result: "rolled_back" }),
  dom("fix.undone", "A fix was undone by the owner.", { fix_id: "fix_sample", check: "SPF", result: "undone" }),
  dom("fix.refused", "A fix was refused before any change was made.", { fix_id: "fix_sample", check: "SPF", reason: "no_zone" }),
  dom("report.ready", "A report was generated.", { report_id: "rpt_sample", formats: ["json", "md"], url: "https://titanos.tech/app/reports", grade: "B" }),
  dom("badge.earned", "A domain earned a badge.", { level: 2, name: "Locked Down", reason: "DMARC enforced" }),
  dom("badge.lost", "A domain lost a badge.", { level: 2, name: "Locked Down", reason: "DMARC policy relaxed" }),
  dom("level.changed", "A domain level moved.", { level: 3, name: "Watched", reason: "Monitoring switched on" }),
  dom("monitor.enabled", "Monitoring was switched on.", { interval_ms: 86400000 }),
  dom("monitor.disabled", "Monitoring was switched off.", { interval_ms: 86400000 }),
  dom("dns.change.proposed", "A DNS change was proposed.", { plan_hash: "sha256:sample", names: [D], provider: "cloudflare" }),
  dom("dns.change.applied", "A DNS change was applied.", { plan_hash: "sha256:sample", names: [D], provider: "cloudflare" }),
  dom("dns.change.reverted", "A DNS change was reverted.", { plan_hash: "sha256:sample", names: [D], provider: "cloudflare" }),
  acc("billing.subscription.created", "A subscription started.", { subscription_id: "sub_sample", product: "monitor_monthly", amount_cents: 14900 }),
  acc("billing.subscription.cancelled", "A subscription was cancelled.", { subscription_id: "sub_sample", product: "monitor_monthly" }),
  acc("billing.payment.succeeded", "A payment succeeded (AUD cents).", { payment_id: "pay_sample", amount_cents: 14900 }),
  acc("billing.payment.failed", "A payment failed (AUD cents).", { payment_id: "pay_sample", amount_cents: 14900 }),
  acc("billing.invoice.created", "An invoice was created (AUD cents).", { invoice_id: "inv_sample", amount_cents: 14900 }),
  acc("billing.refund.issued", "A refund was issued (AUD cents).", { refund_id: "ref_sample", amount_cents: 14900 }),
  acc("key.created", "An API key was created (id only, never the secret).", { key_id: "key_sample", prefix: "tk_0a1b2c3d", scopes: ["domains:read"] }),
  acc("key.revoked", "An API key was revoked.", { key_id: "key_sample" }),
  acc("webhook.endpoint.disabled", "One of your webhook endpoints was switched off after five days of failures or a 410 Gone answer.", { endpoint_id: "whe_sample", reason: "gone_410" }, true),
  acc("integration.connection.failed", "An integration connection failed its health check.", { connection_id: "con_sample", kind: "webhook", reason: "timeout" }),
  acc("import.completed", "A data import finished.", { import_id: "imp_sample", counts: { added: 3, skipped: 0 } }),
  acc("export.ready", "A data export is ready.", { export_id: "exp_sample" }),
];
const KNOWN = new Map(IPAAS_EVENTS.map((e) => [e.type, e]));
export const ipaasEvent = (type: string): IpaasEvent | undefined => KNOWN.get(type);
// The envelope the webhooks layer sends (src/webhooks/service.ts envelope()), filled with fixed sample values. Deterministic, so a polling trigger shows stable test data.
export function sampleEnvelope(e: IpaasEvent): Record<string, unknown> {
  return {
    id: `evt_sample_${e.type.replace(/\./g, "_")}`, type: e.type, api_version: IPAAS_API_VERSION, created: "2026-12-01T00:00:00.000Z", account_id: "acc_sample",
    ...(e.scope === "domain" ? { domain: { id: "dom_sample", name: D } } : {}), data: e.data, seq: 1,
  };
}
