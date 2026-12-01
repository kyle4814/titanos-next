// Emit points. Every function here is BEST EFFORT and NEVER throws: the customer's request already committed, and an outbox hiccup must not
// turn a saved fix into a 500. A missed emission is healed by the next emission for the same domain (cursor + deterministic ids) or by reconcile().
import type { DomainState, OwnerEvent } from "../owner/engine.ts";
import type { DomainRow, Purchase } from "../store.ts";
import type { EventStore } from "./store.ts";
import { sha256Hex } from "../util.ts";
import { EMITTED, type EventType, type NewEvent } from "./types.ts";

export interface EmitDeps { events?: EventStore; now: () => number; log?: (line: string) => void }
const fail = (d: EmitDeps, what: string, e: unknown) => { try { d.log?.(`events: ${what} failed: ${e instanceof Error ? e.message : String(e)}`.slice(0, 300)); } catch { /* logging must not throw either */ } };

// Deterministic id: the same fact always hashes to the same id, so a replay is INSERT OR IGNORE.
export async function eventId(...parts: (string | number | undefined)[]): Promise<string> { return "evt_" + (await sha256Hex(parts.map((p) => p ?? "").join("|"))).slice(0, 24); }
export const findingId = (domainId: string, check: string) => `fnd_${domainId}_${check}`;

/** Write one event. Returns true when a new row was written. Unknown types are refused (the catalogue is the contract). */
export async function emit(d: EmitDeps, e: NewEvent): Promise<boolean> {
  if (!d.events) return false;
  try { return await d.events.append(e); } catch (err) { fail(d, e.type, err); return false; }
}

// ---- owner engine: OwnerEvent -> catalogue ----
const SCAN_RX = /^(.*?): grade (\S+), score (\d+)/;
const LEVEL_RX = /^L(\d+) to L(\d+) (.*)$/;
interface Mapped { type: EventType; data: Record<string, unknown> }
function mapOwnerEvent(s: DomainState, e: OwnerEvent): Mapped | undefined {
  const fnd = e.check ? findingId(s.domainId, e.check) : undefined, rec = e.check ? s.findings[e.check] : undefined;
  const fix = e.check ? [...s.fixes].reverse().find((f) => f.check === e.check && f.appliedAt <= e.at) : undefined;
  switch (e.kind) {
    case "scan": {
      const m = SCAN_RX.exec(e.detail);
      const counts: Record<string, number> = {}; if (e.scanId && s.lastScan?.id === e.scanId) for (const f of Object.values(s.findings)) counts[f.state] = (counts[f.state] ?? 0) + 1;
      return { type: "scan.completed", data: { scan_id: e.scanId, cause: m?.[1] ?? "scan", grade: m?.[2], score: m ? Number(m[3]) : undefined, ...(Object.keys(counts).length ? { counts } : {}) } };
    }
    case "proven_fixed": return { type: "finding.fixed", data: { finding_id: fnd, check: e.check, proof: { scan_id: e.scanId, at: new Date(e.at).toISOString(), detail: e.detail }, minutes_given_back: rec ? Math.max(0, rec.minutesByHand - rec.minutesWithPlan) : 0 } };
    case "regressed": return { type: "finding.regressed", data: { finding_id: fnd, check: e.check, detail: e.detail, episodes: rec?.episodes } };
    case "fix_applied": return { type: "fix.applied", data: { fix_id: fix?.id, check: e.check, edits: (fix?.edits ?? []).map((x) => ({ name: x.name, kind: x.kind, before: x.before, after: x.after })), result: fix?.status, detail: e.detail } };
    case "fix_rolled_back": return { type: "fix.rolled_back", data: { fix_id: fix?.id, check: e.check, result: fix?.status ?? "rolled_back", detail: e.detail } };
    case "fix_undone": return { type: "fix.undone", data: { fix_id: fix?.id, check: e.check, result: "undone", detail: e.detail } };
    case "fix_refused": return { type: "fix.refused", data: { fix_id: fix?.id, check: e.check, result: "refused", detail: e.detail } };
    case "badge_earned": return { type: "badge.earned", data: { level: s.badge?.level, reason: e.detail } };
    case "badge_lost": return { type: "badge.lost", data: { reason: e.detail } };
    case "level_up": case "level_down": { const m = LEVEL_RX.exec(e.detail); return { type: "level.changed", data: { direction: e.kind === "level_up" ? "up" : "down", from: m ? Number(m[1]) : undefined, level: m ? Number(m[2]) : s.level, name: m?.[3] ?? s.levelName, reason: e.detail } }; }
    case "monitor_on": return { type: "monitor.enabled", data: { interval_ms: s.monitor.intervalMs } };
    case "monitor_off": return { type: "monitor.disabled", data: {} };
  }
}
const base = (s: DomainState) => ({ accountId: s.accountId, domainId: s.domainId, domain: s.domain });

/** Episode counts per check, taken BEFORE a mutation, so emitOwnerState can tell a finding that just opened from one that was already open. */
export function snapshotEpisodes(s: DomainState): Record<string, number> { const o: Record<string, number> = {}; for (const f of Object.values(s.findings)) o[f.check] = f.episodes; return o; }

/**
 * Turn the owner state's new events into outbox rows, after the state was committed.
 * `since` (the request start) bounds the first emission for a domain with no cursor, so history is never replayed as news.
 * `before` (snapshotEpisodes) lets finding.opened fire exactly once per new episode; without it every currently OPEN finding is reconciled (idempotent).
 * Returns the number of NEW rows written.
 */
export async function emitOwnerState(d: EmitDeps, s: DomainState, o: { since: number; before?: Record<string, number> }): Promise<number> {
  if (!d.events) return 0;
  try {
    const cur = await d.events.cursor(s.domainId), from = cur ?? o.since;
    let n = 0, max = from; const seen = new Map<string, number>();
    for (const e of s.events) {
      if (e.at < from) continue;
      max = Math.max(max, e.at);
      const m = mapOwnerEvent(s, e); if (!m) continue;
      const key = [e.kind, e.check ?? "", e.scanId ?? "", e.at].join("|"), ord = seen.get(key) ?? 0; seen.set(key, ord + 1);
      if (await d.events.append({ id: await eventId(s.accountId, s.domainId, m.type, e.check, e.scanId, e.at, ord), ...base(s), type: m.type, occurredAt: e.at, data: m.data })) n++;
    }
    for (const f of Object.values(s.findings)) {
      if (f.state !== "OPEN" || (o.before && f.episodes <= (o.before[f.check] ?? 0))) continue;
      const at = f.firstSeenAt;
      if (await d.events.append({ id: await eventId(s.accountId, s.domainId, "finding.opened", f.check, f.episodes), ...base(s), type: "finding.opened", occurredAt: at, data: { finding_id: findingId(s.domainId, f.check), check: f.check, severity: f.status === "FAIL" ? "high" : "medium", detail: f.detail, fix_available: !!f.fix, fix_kind: ["SPF", "DMARC"].includes(f.check) ? "auto" : "guided", episode: f.episodes } })) n++;
    }
    await d.events.setCursor(s.domainId, s.accountId, Math.max(max, cur ?? 0));
    return n;
  } catch (e) { fail(d, "owner state", e); return 0; }
}
/** Heal after a crash: emit everything the state still justifies (all its events from `since`, and every OPEN finding). Safe to run any time. */
export const reconcile = (d: EmitDeps, s: DomainState, since = 0) => emitOwnerState(d, s, { since });

/** report.ready: once per scan version of a domain's report (opening the report twice on the same scan does not re-announce it). */
export async function emitReportReady(d: EmitDeps, s: DomainState, siteOrigin: string): Promise<boolean> {
  const scanId = s.lastScan?.id ?? "noscan", rid = `rpt_${s.domainId}_${scanId}`;
  return emit(d, { id: await eventId(s.accountId, s.domainId, "report.ready", rid), ...base(s), type: "report.ready", occurredAt: s.lastScan?.at ?? d.now(), data: { report_id: rid, formats: ["json", "md"], url: `${siteOrigin}/app`, path: `/app/domains/${s.domainId}/report`, grade: s.lastScan?.grade, authenticated: true } });
}

// ---- domains ----
export async function emitDomain(d: EmitDeps, type: "domain.added" | "domain.verified", row: DomainRow): Promise<boolean> {
  const at = type === "domain.verified" ? row.verifiedAt ?? d.now() : d.now();
  return emit(d, { id: await eventId(row.accountId, row.id, type), accountId: row.accountId, domainId: row.id, domain: row.domain, type, occurredAt: at, data: type === "domain.verified" ? { domain: row.domain, verified_at: new Date(at).toISOString() } : { domain: row.domain } });
}

// ---- billing: verified Stripe events the existing handler already processes. Ids derive from the underlying fact (purchase, invoice, subscription), so Stripe retries and double deliveries replay safely. ----
export interface BillingStore { purchaseById(id: string): Promise<Purchase | undefined>; purchaseByCheckout(id: string): Promise<Purchase | undefined>; purchaseByPaymentIntent(pi: string): Promise<Purchase | undefined>; subscriptionById(id: string): Promise<{ id: string; accountId: string; purchaseId: string; productId: string } | undefined> }
export interface StripeEv { id: string; type: string; data: { object: Record<string, any> } }
const idOf = (v: unknown) => (typeof v === "object" && v ? String((v as { id?: unknown }).id ?? "") : String(v ?? ""));
const cents = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.trunc(v) : undefined);
/** Call after svc.handleStripeEvent with its result. Emits on handled and duplicate (a replay is a no-op), and on the ignored payment_failed. Returns rows written. */
export async function emitBilling(d: EmitDeps & { store: BillingStore }, ev: StripeEv, result: string): Promise<number> {
  if (!d.events) return 0;
  try {
    const o = ev.data.object ?? {}, ok = result === "handled" || result === "duplicate";
    // `key` names the underlying fact (not the Stripe event id), so Stripe sending two event ids for one payment still yields one outbox row.
    const out: { type: EventType; accountId: string; key: string; data: Record<string, unknown> }[] = [];
    const cur = "aud";
    if (ok && (ev.type === "checkout.session.completed" || ev.type === "checkout.session.async_payment_succeeded") && o.payment_status === "paid") {
      const mid = typeof o.metadata?.purchase_id === "string" ? o.metadata.purchase_id : undefined;
      const p = (await d.store.purchaseByCheckout(String(o.id))) ?? (mid ? await d.store.purchaseById(mid) : undefined);
      if (p) {
        out.push({ type: "billing.payment.succeeded", accountId: p.accountId, key: `purchase:${p.id}`, data: { purchase_id: p.id, product_id: p.productId, amount_cents: p.amountCents, currency: cur, ...(p.domain ? { domain: p.domain } : {}) } });
        if (o.subscription || p.subscriptionId) out.push({ type: "billing.subscription.created", accountId: p.accountId, key: `purchase:${p.id}`, data: { subscription_id: idOf(o.subscription ?? p.subscriptionId), product_id: p.productId, purchase_id: p.id } });
      }
    } else if (ok && ev.type === "invoice.paid" && o.subscription) {
      const sub = await d.store.subscriptionById(idOf(o.subscription));
      // The first invoice of a subscription is the same payment the checkout event already announced: only renewals emit from invoice.paid.
      if (sub && o.billing_reason !== "subscription_create") {
        const amount = cents(o.amount_paid);
        out.push({ type: "billing.payment.succeeded", accountId: sub.accountId, key: `invoice:${String(o.id ?? "")}`, data: { invoice_id: String(o.id ?? ""), subscription_id: sub.id, product_id: sub.productId, amount_cents: amount, currency: cur, cycle: "renewal" } });
        out.push({ type: "billing.invoice.created", accountId: sub.accountId, key: `invoice:${String(o.id ?? "")}`, data: { invoice_id: String(o.id ?? ""), subscription_id: sub.id, amount_cents: amount, currency: cur } });
      }
    } else if ((result === "ignored" || result === "duplicate") && ev.type === "invoice.payment_failed" && o.subscription) {
      const sub = await d.store.subscriptionById(idOf(o.subscription));
      if (sub) out.push({ type: "billing.payment.failed", accountId: sub.accountId, key: `invoice:${String(o.id ?? "")}:${cents(o.attempt_count) ?? 0}`, data: { invoice_id: String(o.id ?? ""), subscription_id: sub.id, product_id: sub.productId, amount_due_cents: cents(o.amount_due), currency: cur, attempt: cents(o.attempt_count) } });
    } else if (ok && ev.type === "charge.refunded" && o.payment_intent) {
      const p = await d.store.purchaseByPaymentIntent(String(o.payment_intent));
      if (p) out.push({ type: "billing.refund.issued", accountId: p.accountId, key: `purchase:${p.id}:${cents(o.amount_refunded) ?? 0}`, data: { purchase_id: p.id, product_id: p.productId, refunded_cents: cents(o.amount_refunded), purchase_cents: p.amountCents, currency: cur } });
    } else if (ok && ev.type === "customer.subscription.deleted") {
      const sub = await d.store.subscriptionById(String(o.id ?? ""));
      if (sub) out.push({ type: "billing.subscription.cancelled", accountId: sub.accountId, key: `sub:${sub.id}`, data: { subscription_id: sub.id, product_id: sub.productId } });
    }
    let n = 0;
    for (const x of out) if (await d.events.append({ id: await eventId("billing", x.accountId, x.type, x.key), accountId: x.accountId, type: x.type, occurredAt: d.now(), data: x.data })) n++;
    return n;
  } catch (e) { fail(d, "billing " + ev.type, e); return 0; }
}
export const emittedTypes = (): readonly EventType[] => EMITTED;
