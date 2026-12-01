// f208: buildDeps(env) assembles the real Deps for the Worker entry from an Env. FAIL CLOSED: a missing binding throws a typed
// BuildDepsError naming the binding (never a secret value); the entry turns it into a 503 with a named reason.
// Nothing here is deployed. The default StoreFactory (f216) is D1Store over env.DB; a per-isolate MemoryStore must never
// pretend to be the shared database, so with no DB binding buildDeps refuses (missing_binding:DB).
import type { Env } from "./env.ts";
import type { Deps, Mailer } from "./service.ts";
import { HttpError } from "./service.ts";
import type { Store } from "./store.ts";
import { MockBilling, RefusingBilling, StripeHttpBilling, type BillingProvider } from "./stripe.ts";
import { dohResolver, type TxtResolver } from "./dns.ts";
import { Throttle } from "./throttle.ts";
import { D1ThrottleStore } from "./d1throttle.ts";
import { D1Store } from "./d1store.ts";
import type { OwnerDeps } from "./service.ts";
import type { ZoneProvider } from "./owner/engine.ts";
import { D1OwnerStore } from "./owner/d1ownerstore.ts";
import { D1MarketStore } from "./market/d1store.ts";
import { D1DisputeCaseStore } from "./market/dispute_case_store.ts";
import { D1AnchorStore } from "./market/audit_anchor.ts";
import type { DisputeTrail } from "./market/dispute_trail.ts";
import { StripeConnectPayments, type JobPayments } from "./market/payments.ts";
import type { MarketDeps } from "./market/service.ts";
import type { EntContext } from "./enterprise/service.ts";
import { D1EntStore, D1ApprovalStore } from "./enterprise/d1store.ts";
import { createOidcVerifier, type Jwks } from "./enterprise/oidc.ts";
import { dnsScan, publicDohResolver } from "./enterprise/estate_dns.ts";
import { RATE_V1 } from "./enterprise/share.ts";
import { makeBookFacts } from "./enterprise/book_facts.ts";
import { parseSealKeys, type SealKeyring } from "./enterprise/seal.ts";
import { D1BookingStore } from "./booking/store.ts";
import { telegramNotifier } from "./booking/telegram.ts";
import type { WebhookDeps } from "./webhooks/service.ts";
import { D1EventStore } from "./events/store.ts";
import { D1HireStore } from "./owner/hire.ts";
import { D1NotifyStore } from "./notify/store.ts";
import type { PayoutProvider } from "./enterprise/types.ts";
import { D1SubscriberStore } from "./subscribe.ts";
import { D1PasswordStore } from "./password.ts";

export type BuildDepsReason = "missing_binding" | "store_adapter_unavailable" | "live_key_refused";
export class BuildDepsError extends Error {
  readonly reason: BuildDepsReason; readonly binding?: string;
  constructor(reason: BuildDepsReason, binding?: string) { super(binding ? `${reason}:${binding}` : reason); this.name = "BuildDepsError"; this.reason = reason; this.binding = binding; }
}
export type StoreFactory = (db: NonNullable<Env["DB"]>, env: Env) => Store;
export interface BuildOpts { side?: boolean; storeFactory?: StoreFactory; billing?: BillingProvider; dns?: TxtResolver; mailer?: Mailer; now?: () => number; fetchFn?: typeof fetch }
export const THROTTLE_LIMITS = { maxFailures: 5, windowMs: 15 * 60_000, lockoutMs: 15 * 60_000 };

// No mail transport is bound yet (PENDING LIVE): refuse loudly instead of dropping login links on the floor.
export const unavailableMailer: Mailer = { async send() { throw new HttpError(503, "mailer_unavailable"); } };
// Explicit opt-out seam (tests, or a deploy that must refuse): throws the typed store_adapter_unavailable reason.
export const noStoreFactory: StoreFactory = () => { throw new BuildDepsError("store_adapter_unavailable"); };
// f216: the shipped default. D1Store over the DB binding ONLY (no secret is read). Missing DB is caught earlier in buildDeps
// as missing_binding:DB, so a per-isolate MemoryStore can never stand in for the shared database.
export const d1StoreFactory: StoreFactory = (db) => new D1Store(db);

// Billing selection. NEVER throws: a misconfigured Stripe setup must fail ONLY the billing routes (checkout, billing, webhook),
// never auth, login, health or dashboard reads (2026-12-01 outage: a live key on the worker 503'd every /auth/* route).
// LIVE needs ALL of: STRIPE_MODE === "live", a key starting sk_live_/rk_live_, STRIPE_WEBHOOK_SECRET set, DEV_OUTBOX not "1".
// Any mismatch yields a RefusingBilling carrying a reason NAME (never a value); the webhook route refuses on it too.
// Test mode: no key = MockBilling (no network), a sk_test_/rk_test_ key = Stripe test; a LIVE key in test mode is refused.
export interface BillingStatus { mode: string; kind: string; ready: boolean; reason?: string }
export function billingStatus(env: Env): BillingStatus {
  const k = env.STRIPE_SECRET_KEY?.trim() ?? "";
  const isLiveKey = k.startsWith("sk_live_") || k.startsWith("rk_live_"), isTestKey = k.startsWith("sk_test_") || k.startsWith("rk_test_");
  if (env.STRIPE_MODE === "live") {
    const refuse = (reason: string): BillingStatus => ({ mode: "live", kind: "refused", ready: false, reason });
    if (!k) return refuse("live_key_missing");
    if (isTestKey) return refuse("test_key_in_live_mode");
    if (!isLiveKey) return refuse("live_key_malformed");
    if (!env.STRIPE_WEBHOOK_SECRET?.trim()) return refuse("live_webhook_secret_missing");
    if (env.DEV_OUTBOX === "1") return refuse("live_dev_outbox_set");
    return { mode: "live", kind: "live", ready: true };
  }
  if (!k) return { mode: "test", kind: "mock", ready: false };
  if (isLiveKey) return { mode: "test", kind: "refused", ready: false, reason: "live_key_in_test_mode" };
  if (isTestKey) return { mode: "test", kind: "test", ready: true };
  return { mode: "test", kind: "mock", ready: false };
}
export function billingFor(env: Env, fetchFn?: typeof fetch): BillingProvider {
  const st = billingStatus(env), k = env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (st.kind === "refused") return new RefusingBilling(st.reason ?? "unknown");
  if (st.kind === "live") return new StripeHttpBilling(k, "live", fetchFn);
  if (st.kind === "test") return new StripeHttpBilling(k, "test", fetchFn);
  return new MockBilling();
}

// ---- 2026-11-10 self-serve wiring (TEST MODE): the owner, market and enterprise seats over the same D1 binding ----
// Every provider below either works with no secret (D1 stores, passive public DoH, OIDC JWKS discovery) or REFUSES with a typed
// 503 (money movement, DNS writes). Nothing here moves money or writes anyone's DNS: binding a payout or live payments provider
// is GATE1/GATE2 and stays out of this file.
const refuse = (code: string) => { throw new HttpError(503, code); };
export const refusingPayouts: PayoutProvider = { async transfer() { return refuse("payouts_unavailable"); } };
export const refusingJobPayments: JobPayments = {
  async createJobCheckout() { return refuse("payments_unavailable"); }, async chargeClaimFee() { return refuse("payments_unavailable"); },
  async refundHold() { return refuse("payments_unavailable"); }, async transfer() { return refuse("payments_unavailable"); },
  async onboardingLink() { return refuse("payments_unavailable"); }, async accountReady() { return false; },
};
// No zone write access to any customer's DNS: auto-fix answers no_zone (the engine's own honest path), the checks still run.
export const noZones: ZoneProvider = { zoneFor: () => undefined };
// Market payments: Stripe Connect in TEST mode only when a test key is bound; otherwise refuse. Connect (job funding, transfers,
// payouts to third parties) deliberately stays TEST-ONLY in live mode: it moves money to other people, the restricted live key was only
// proven for Checkout, and it has had no live review. Live mode therefore gets refusingJobPayments / refusingPayouts (503), never a surprise transfer.
export function jobPaymentsFor(env: Env, fetchFn?: typeof fetch): JobPayments {
  const k = env.STRIPE_SECRET_KEY?.trim();
  if (k && env.STRIPE_MODE !== "live" && (k.startsWith("sk_test_") || k.startsWith("rk_test_"))) return new StripeConnectPayments(k, "test", fetchFn);
  return refusingJobPayments;
}
// OIDC discovery: issuer -> /.well-known/openid-configuration -> jwks_uri, https only, 5 s budget per fetch.
export function discoveryJwks(fetchFn: typeof fetch = fetch): (issuer: string) => Promise<Jwks> {
  const get = async (url: string) => {
    if (!/^https:\/\//.test(url)) throw new Error("oidc_https_only");
    const r = await fetchFn(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(5000) });
    if (!r.ok) throw new Error("oidc_fetch_" + r.status);
    return r.json() as Promise<any>;
  };
  return async (issuer) => { const conf = await get(issuer.replace(/\/+$/, "") + "/.well-known/openid-configuration"); return get(String(conf?.jwks_uri ?? "")); };
}
const integrationKeysOf = (env: Env): SealKeyring | undefined => { try { return parseSealKeys(env.INTEGRATION_SEAL_KEYS); } catch { return undefined; } };   // absent = notifier writes 503, never plaintext
const sealKeysOf = (env: Env): SealKeyring | undefined => { try { return parseSealKeys(env.SSO_SEAL_KEYS); } catch { return undefined; } };   // absent = putSso 503, never plaintext
const integrationSealKeysOf = (env: Env): SealKeyring | undefined => { try { return parseSealKeys(env.INTEGRATION_SEAL_KEYS); } catch { return undefined; } };   // absent = DNS connect 503, never plaintext
// TEST MODE mailer: DEV_OUTBOX="1" parks each message in the dev_outbox table (0025) instead of sending it. Refused in live mode.
export function devOutboxMailer(db: NonNullable<Env["DB"]>, now: () => number): Mailer {
  return { async send(to, subject, text) {
    const t = now();
    await db.prepare("DELETE FROM dev_outbox WHERE created_at < ?").bind(t - 86_400_000).run();   // keep one day, never a growing pile of login links
    await db.prepare("INSERT INTO dev_outbox (to_addr, subject, body, created_at) VALUES (?, ?, ?, ?)").bind(to, subject, text, t).run();
  } };
}
// Live mailer over Resend (POST https://api.resend.com/emails). The key lives only in the Authorization header: a non-2xx throws a
// fixed 502 mailer_failed and neither the key nor Resend's response body is ever read into the error or logged.
export function resendMailer(apiKey: string, from: string, fetchFn: typeof fetch = fetch): Mailer {
  return { async send(to, subject, text) {
    let ok = false;
    try {
      const r = await fetchFn("https://api.resend.com/emails", {
        method: "POST", headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
        body: JSON.stringify({ from, to, subject, text }), signal: AbortSignal.timeout(8000),
      });
      ok = r.status >= 200 && r.status < 300;
    } catch { ok = false; }
    if (!ok) throw new HttpError(502, "mailer_failed");
  } };
}
export function mailerFor(env: Env, now: () => number, fetchFn?: typeof fetch): Mailer {
  const rk = env.RESEND_API_KEY?.trim();
  if (rk) return resendMailer(rk, env.MAIL_FROM?.trim() || "TITANOS <login@titanos.tech>", fetchFn);
  if (env.DEV_OUTBOX !== "1" || !env.DB) return unavailableMailer;
  if (env.STRIPE_MODE === "live") return unavailableMailer;   // dev outbox is refused in live mode; never throw (that would take down every route), login mail just answers 503 mailer_unavailable
  return devOutboxMailer(env.DB, now);
}
// f381: the dispute trail over D1 (migrations 0006 audit_anchor + 0007 dispute_case). The tenant of a case is the job's owner account,
// resolved from the market store; an unknown job is absent on read and refused on write (D1 invariant). CAS state lives in the
// instance, so sideDeps (one call per request) builds a fresh store each time. No DB bound = the caller keeps memoryTrail (service.ts).
export function disputeTrailFor(db: NonNullable<Env["DB"]>, market: Pick<MarketDeps["store"], "getJob">): DisputeTrail {
  return { cases: new D1DisputeCaseStore(db, async (jobId) => (await market.getJob(jobId))?.ownerAccountId), anchors: new D1AnchorStore(db) };
}
export function sideDeps(env: Env, fetchFn?: typeof fetch): { owner: OwnerDeps; market: MarketDeps; ent: EntContext } {
  const db = env.DB; if (!db) throw new BuildDepsError("missing_binding", "DB");
  const doh = () => publicDohResolver();
  const internalSecret = env.INTERNAL_API_SECRET || undefined;
  const marketStore = new D1MarketStore(db);
  return {
    owner: { store: new D1OwnerStore(db), doh, zones: noZones },
    market: { store: marketStore, payments: jobPaymentsFor(env, fetchFn), doh, internalSecret, disputes: disputeTrailFor(db, marketStore) },
    ent: {
      store: new D1EntStore(db), approvals: new D1ApprovalStore(db), idp: createOidcVerifier({ fetchJwks: discoveryJwks(fetchFn) }),
      payouts: refusingPayouts, scan: dnsScan({ resolver: publicDohResolver(), resolverSource: "cloudflare-dns.com (DNS-over-HTTPS, passive public records)" }),
      rates: RATE_V1, internalSecret, sealKeys: sealKeysOf(env), book: makeBookFacts(env as { DB?: any }),
    },
  };
}

// Outbound webhooks need the sealing keyring for signing secrets. INTEGRATION_SEAL_KEYS absent or malformed = no webhooks (routes answer 503), never a plaintext secret.
export function webhooksFor(env: Env, now: () => number, store: Pick<Store, "accountById">, mailer: Mailer, fetchFn?: typeof fetch): WebhookDeps | undefined {
  const db = env.DB; let seal: SealKeyring;
  try { seal = parseSealKeys(env.INTEGRATION_SEAL_KEYS); } catch { return undefined; }
  if (!db) return undefined;
  return { db, seal, now, fetchFn, log: (l) => console.log(l), notifyOwner: async (accountId, subject, text) => { const acc = await store.accountById(accountId); if (acc) await mailer.send(acc.email, subject, text); } };
}
export function buildDeps(env: Env, opts: BuildOpts = {}): Deps {
  const db = env.DB;
  if (!db) throw new BuildDepsError("missing_binding", "DB");
  const siteOrigin = env.TITANOS_SITE_ORIGIN;
  if (!siteOrigin) throw new BuildDepsError("missing_binding", "TITANOS_SITE_ORIGIN");
  const store = (opts.storeFactory ?? d1StoreFactory)(db, env);
  const now = opts.now ?? (() => Date.now());
  const mailer = opts.mailer ?? mailerFor(env, now, opts.fetchFn);
  const webhooks = webhooksFor(env, now, store, mailer, opts.fetchFn);
  return {
    ...(opts.side === false ? {} : sideDeps(env, opts.fetchFn)),
    subscribers: new D1SubscriberStore(db),
    passwords: new D1PasswordStore(db),
    store, billing: opts.billing ?? billingFor(env, opts.fetchFn), dns: opts.dns ?? dohResolver(opts.fetchFn),
    mailer, now, siteOrigin,
    webhookSecret: env.STRIPE_WEBHOOK_SECRET || undefined, stripeMode: billingStatus(env).mode === "live" ? "live" : "test",
    booking: { store: new D1BookingStore(db), notify: telegramNotifier(env, opts.fetchFn), log: (l) => console.log(l) },
    events: new D1EventStore(db),
    notify: { store: new D1NotifyStore(db), sealKeys: integrationKeysOf(env), fetchFn: opts.fetchFn, log: (l) => console.log(l) },
    dnsconn: { db, seal: integrationSealKeysOf(env), fetch: opts.fetchFn },
    hire: { store: new D1HireStore(db), notify: telegramNotifier(env, opts.fetchFn), log: (l) => console.log(l) },
    ...(webhooks ? { webhooks } : {}),
  };
}

// Shared (D1) throttle, one per DB binding object so every request on an isolate reuses it. Returns undefined with no DB.
const throttles = new WeakMap<object, Throttle>();
export function throttleFor(env: Env, now: () => number = () => Date.now(), log?: (l: string) => void): Throttle | undefined {
  const db = env.DB; if (!db) return undefined;
  let t = throttles.get(db);
  if (!t) { t = new Throttle({ ...THROTTLE_LIMITS, now, log }, new D1ThrottleStore(db)); throttles.set(db, t); }
  return t;
}
