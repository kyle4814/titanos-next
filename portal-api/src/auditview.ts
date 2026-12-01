// Account audit log view (saas-15). READ-ONLY and DERIVED: it merges rows that already exist (api keys, domains, purchases,
// subscriptions, hire requests). There is no audit table. Logins, password changes and other sign-in events are not recorded
// anywhere yet, so they cannot appear here, and the response says so. Never emits a key hash, token, session or DNS token.
import type { Deps } from "./service.ts";
import type { Account } from "./store.ts";

export const AUDIT_DEFAULT_LIMIT = 100, AUDIT_MAX_LIMIT = 200;
export type AuditKind = "key_created" | "key_revoked" | "domain_verified" | "purchase_paid" | "purchase_refunded" | "subscription_started" | "subscription_ended" | "hire_requested";
export interface AuditEvent { id: string; at: number; kind: AuditKind; title: string; detail: string }
export const AUDIT_NOT_RECORDED = [
  "Sign-ins and sign-outs",
  "Password changes and resets",
  "When a domain was first added (only when it was verified)",
  "Changes to key spending limits",
];
const KIND_RANK: Record<AuditKind, number> = { key_created: 0, key_revoked: 1, domain_verified: 2, purchase_paid: 3, purchase_refunded: 4, subscription_started: 5, subscription_ended: 6, hire_requested: 7 };

export function auditLimit(raw: string | null | undefined): number {
  if (raw === null || raw === undefined || !/^\d{1,6}$/.test(raw.trim())) return AUDIT_DEFAULT_LIMIT;
  const n = Number(raw);
  return n < 1 ? AUDIT_DEFAULT_LIMIT : Math.min(n, AUDIT_MAX_LIMIT);
}
// Newest first; equal times fall back to kind then id so the order is stable across calls.
export const byNewest = (x: AuditEvent, y: AuditEvent) => y.at - x.at || KIND_RANK[x.kind] - KIND_RANK[y.kind] || (x.id < y.id ? -1 : x.id > y.id ? 1 : 0);
const aud = (cents: number) => `AU$${(cents / 100).toFixed(2)}`;
const safe = (s: unknown) => String(s ?? "").replace(/[\r\n]+/g, " ").slice(0, 200);

export async function auditView(d: Deps, a: Account, limitRaw?: string | null) {
  const limit = auditLimit(limitRaw);
  const ev: AuditEvent[] = [];
  for (const k of await d.store.keysFor(a.id)) {
    if (k.accountId !== a.id) continue;
    const handle = k.prefix ?? "older key";
    ev.push({ id: `key_created:${k.id}`, at: k.createdAt, kind: "key_created", title: "API key created", detail: `${handle}, permissions: ${k.scopes.length ? k.scopes.map(safe).join(", ") : "none"}` });
    if (k.revokedAt) ev.push({ id: `key_revoked:${k.id}`, at: k.revokedAt, kind: "key_revoked", title: "API key revoked", detail: handle });
  }
  for (const x of await d.store.domainsFor(a.id)) {
    if (x.accountId !== a.id || !x.verifiedAt) continue;
    ev.push({ id: `domain_verified:${x.id}`, at: x.verifiedAt, kind: "domain_verified", title: "Domain verified", detail: safe(x.domain) });
  }
  for (const p of await d.store.purchasesFor(a.id)) {
    if (p.accountId !== a.id) continue;
    const what = `${safe(p.productId)}${p.domain ? " for " + safe(p.domain) : ""}`;
    if (p.paidAt) ev.push({ id: `purchase_paid:${p.id}`, at: p.paidAt, kind: "purchase_paid", title: "Purchase paid", detail: `${what}, ${aud(p.amountCents)}` });
    if (p.refundedAt) ev.push({ id: `purchase_refunded:${p.id}`, at: p.refundedAt, kind: "purchase_refunded", title: "Purchase refunded", detail: `${what}, ${aud(p.refundedCents)}` });
  }
  for (const s of await d.store.subscriptionsFor(a.id)) {
    if (s.accountId !== a.id) continue;
    ev.push({ id: `subscription_started:${s.id}`, at: s.startedAt, kind: "subscription_started", title: "Subscription started", detail: safe(s.productId) });
    if (s.cancelledAt) ev.push({ id: `subscription_ended:${s.id}`, at: s.cancelledAt, kind: "subscription_ended", title: "Subscription ended", detail: safe(s.productId) });
  }
  const hireAvailable = !!d.hire;
  if (d.hire) {
    for (const h of await d.hire.store.listFor(a.id, AUDIT_MAX_LIMIT)) {
      if (h.accountId !== a.id) continue;
      ev.push({ id: `hire_requested:${h.id}`, at: h.createdAt, kind: "hire_requested", title: "Hire request sent", detail: `${safe(h.domain)}${h.check ? ", check " + safe(h.check) : ""}` });
    }
  }
  ev.sort(byNewest);
  return {
    events: ev.slice(0, limit),
    total: ev.length,
    limit,
    truncated: ev.length > limit,
    notRecorded: AUDIT_NOT_RECORDED,
    sourcesUnavailable: hireAvailable ? [] : ["Hire requests"],
    note: "This list is built from records we already keep. It is not a full security log.",
  };
}
