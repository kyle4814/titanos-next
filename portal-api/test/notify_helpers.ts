// Shared fixtures for the notifier suites. SYNTHETIC only: fake hook URLs, a fake bot token, example.com.au domains. Nothing here reaches a network.
import { make } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { MemoryNotifyStore, D1NotifyStore } from "../src/notify/store.ts";
import { newSealKey } from "../src/enterprise/seal.ts";
import type { NotifyBinding, NotifyDeps, NotifyEvent, NotifyStore } from "../src/notify/types.ts";

export const SLACK = "https://hooks.slack.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx";
export const DISCORD = "https://discord.com/api/webhooks/123456789012345678/abcDEF_ghiJKL-mnoPQRstuVWX";
export const TEAMS = "https://prod-12.australiaeast.logic.azure.com:443/workflows/abc123def456/triggers/manual/paths/invoke?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=AbCdEfSyntheticSig";
export const TG_TOKEN = "123456789:AAH_example-token-abcdefghijklmnopqrstuv";
export const TG_CHAT = "-1001234567890";
export const STORES = ["memory", "d1"] as const;

export interface FetchCall { url: string; body: any; init: RequestInit }
export interface Reply { status?: number; body?: string; headers?: Record<string, string>; throws?: boolean }
export function mockFetch() {
  const calls: FetchCall[] = []; const queue: Reply[] = []; let dflt: Reply = { status: 200, body: "ok" };
  const fn = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), body: init?.body ? JSON.parse(String(init.body)) : undefined, init: init ?? {} });
    const r = queue.shift() ?? dflt;
    if (r.throws) throw new Error("connect failed to " + String(url));
    return new Response(r.body ?? "", { status: r.status ?? 200, headers: r.headers });
  }) as typeof fetch;
  return { fn, calls, queue, set: (r: Reply) => { dflt = r; } };
}

export const ev = (n: number, over: Partial<NotifyEvent> = {}, data: Partial<NotifyEvent["data"]> = {}): NotifyEvent => ({
  id: `evt_${n}`, type: "finding.opened", occurredAt: 0, domain: { id: "dom_1", name: "example.com.au" },
  data: { check: `spf_${n}`, title: "SPF record is too permissive", severity: "high", detail: "The SPF record allows any server to send as this domain.", episode: 1, proofUrl: "https://titanos.tech/app/findings#spf", ...data }, ...over,
});

export function setup(kind: (typeof STORES)[number], opts: { noKeys?: boolean } = {}) {
  const h = make();
  const store: NotifyStore = kind === "d1" ? new D1NotifyStore(new FakeD1()) : new MemoryNotifyStore();
  const fx = mockFetch();
  const ring = { current: "k1", keys: { k1: newSealKey() } };
  const binding: NotifyBinding = { store, sealKeys: opts.noKeys ? undefined : ring, fetchFn: fx.fn };
  h.deps.notify = binding;
  const nd = (): NotifyDeps => ({ ...binding, mailer: h.deps.mailer, now: h.deps.now, siteOrigin: h.deps.siteOrigin });
  return { h, store, fx, ring, binding, nd };
}
export type Ctx = ReturnType<typeof setup>;
export async function owner(c: Ctx, email = "owner@example.com.au") { const s = await c.h.login(email); return { token: s.session, id: s.account.id as string }; }
export async function mk(c: Ctx, token: string, kind: string, config: unknown, extra: Record<string, unknown> = {}) {
  const r = await c.h.req("POST", "/app/notifiers", { token, body: { kind, name: `${kind} alerts`, config, ...extra } });
  return { status: r.status, json: await r.json() as any };
}
