// Shared rig for the webhook suites. SYNTHETIC: a real-SQLite D1 stand-in that applies migrations/0033_webhooks.sql, with a transactional batch()
// like D1's, a scripted receiver (fetch) and a scripted resolver. Nothing here touches the network.
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import type { D1Like, D1Statement } from "../src/env.ts";
import { newSealKey } from "../src/enterprise/seal.ts";
import type { WebhookDeps } from "../src/webhooks/service.ts";
import { make } from "./harness.ts";

export class WhD1 implements D1Like {
  db = new DatabaseSync(":memory:"); failBatchAt = -1;
  constructor() { this.db.exec(readFileSync(new URL("../migrations/0033_webhooks.sql", import.meta.url), "utf8")); }
  prepare(sql: string): D1Statement {
    const self = this; let args: unknown[] = [];
    const st: D1Statement & { sql: string } = {
      sql,
      bind(...a: unknown[]) { args = a.map((x) => (x === undefined ? null : x)); return st; },
      async first<T>() { return (self.db.prepare(sql).get(...(args as never[])) as T | undefined) ?? null; },
      async all<T>() { return { results: self.db.prepare(sql).all(...(args as never[])) as T[] }; },
      async run() { const r = self.db.prepare(sql).run(...(args as never[])); return { meta: { changes: Number(r.changes) } }; },
    };
    return st;
  }
  async batch(stmts: D1Statement[]) {   // one transaction: any failure rolls every statement back
    this.db.exec("BEGIN");
    try { const out = []; for (const [i, s] of stmts.entries()) { if (i === this.failBatchAt) throw new Error("injected"); out.push(await s.run()); } this.db.exec("COMMIT"); return out; }
    catch (e) { this.db.exec("ROLLBACK"); throw e; }
  }
  count(table: string, where = "1=1") { return Number((this.db.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ${where}`).get() as { n: number }).n); }
}
export const sealRing = () => ({ current: "k1", keys: { k1: newSealKey() } });
export interface Call { url: string; headers: Record<string, string>; body: string; init: RequestInit }
export type Reply = { status: number; headers?: Record<string, string>; body?: string } | "throw" | "timeout";
export function rig(opts: { reply?: (c: Call, n: number) => Reply; resolve?: (host: string) => string[] } = {}) {
  const h = make();
  const wd = new WhD1(); const calls: Call[] = [];
  const reply = opts.reply ?? (() => ({ status: 200, body: "ok" }));
  const fetchFn = (async (url: string, init: RequestInit) => {
    const c: Call = { url: String(url), headers: { ...(init.headers as Record<string, string>) }, body: String(init.body ?? ""), init };
    calls.push(c);
    const r = reply(c, calls.length);
    if (r === "throw") throw new TypeError("network down");
    if (r === "timeout") throw Object.assign(new Error("t"), { name: "TimeoutError" });
    return new Response(r.body ?? "", { status: r.status, headers: r.headers });
  }) as unknown as typeof fetch;
  const resolve = async (host: string) => (opts.resolve ? opts.resolve(host) : ["93.184.216.34"]);
  const wh: WebhookDeps = { db: wd, seal: sealRing(), now: () => h.clock.t, fetchFn, resolve, notifyOwner: async (to, subject, text) => { h.mailer.send(`acct:${to}`, subject, text); } };
  h.deps.webhooks = wh;
  return { h, wd, wh, calls };
}
export const URL1 = "https://hooks.customer.com.au/titanos";
