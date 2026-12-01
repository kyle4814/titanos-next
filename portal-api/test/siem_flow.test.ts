// SIEM lane: pull feed (auth, scope, cursor, pages, rate limit), destinations CRUD, Splunk HEC and Sentinel push pumps against
// in-process fake servers, cursor advances only on 2xx, 413 split-and-retry, sealed secrets, tenant isolation, source scan.
// Runs on the Memory store and on D1 (FakeD1 over real SQLite, with a spine-shaped event_log created here for the reads).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { make, T0 } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { newSealKey, SealError, type SealKeyring } from "../src/enterprise/seal.ts";
import { D1EventLog, D1SiemStore, MemoryEventLog, MemorySiemStore } from "../src/siem/store.ts";
import { siemTick, type SiemDeps } from "../src/siem/pump.ts";
import { sha256Hex } from "../src/util.ts";
import type { EventReader, HttpResult, SiemHttp, SiemStore } from "../src/siem/types.ts";

type Call = { url: string; method: string; headers: Record<string, string>; body: string };
class FakeNet {
  calls: Call[] = []; handlers: ((c: Call) => HttpResult | undefined)[] = []; default: HttpResult = { status: 200, body: '{"text":"Success","code":0}' };
  http: SiemHttp = async (url, init) => { const c = { url, method: init.method, headers: init.headers, body: init.body ?? "" }; this.calls.push(c); for (const h of this.handlers) { const r = h(c); if (r) return r; } return this.default; };
  hec = () => this.calls.filter((c) => c.url.includes("/services/collector/event"));
}
const ring: SealKeyring = (() => { const k = newSealKey(); return { current: "k1", keys: { k1: k } }; })();
const HEC_TOKEN = "11111111-2222-3333-4444-555555555555";
const GUID_T = "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee", GUID_C = "99999999-8888-7777-6666-555555555555";
const DCR = "dcr-" + "0123456789abcdef".repeat(2);
const SECRET = "entra_client_secret_VALUE_xyz";

async function setup(kind: "memory" | "d1") {
  const h = make();
  let store: SiemStore, events: EventReader, push: (a: string, id: string, type?: string, data?: unknown, domain?: string) => Promise<void>;
  if (kind === "memory") {
    const log = new MemoryEventLog(); store = new MemorySiemStore(); events = log;
    push = async (a, id, type = "finding.opened", data = { check: "dmarc", state: "FAIL", detail: "No DMARC" }, domain = "example.com.au") => { log.add({ id, account_id: a, type, occurred_at: h.clock.t, domain_id: "dom_1", domain, data }); };
  } else {
    const db = new FakeD1();
    db.db.exec("CREATE TABLE IF NOT EXISTS event_log (seq INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT NOT NULL UNIQUE, account_id TEXT NOT NULL, tenant_id TEXT, domain_id TEXT, domain TEXT, type TEXT NOT NULL, api_version TEXT NOT NULL, occurred_at INTEGER NOT NULL, data_json TEXT NOT NULL)");
    store = new D1SiemStore(db); events = new D1EventLog(db);
    push = async (a, id, type = "finding.opened", data = { check: "dmarc", state: "FAIL", detail: "No DMARC" }, domain = "example.com.au") => { db.db.prepare("INSERT INTO event_log (id,account_id,domain_id,domain,type,api_version,occurred_at,data_json) VALUES (?,?,?,?,?,?,?,?)").run(id, a, "dom_1", domain, type, "2026-12-01", h.clock.t, JSON.stringify(data)); };
  }
  const net = new FakeNet();
  const siem: SiemDeps = { store, events, http: net.http, now: () => h.clock.t, seal: () => ring };
  (h.deps as any).siem = siem;
  async function owner(email: string) {
    const s = await h.login(email);
    return { session: s.session as string, id: s.account.id as string };
  }
  async function apiKey(accountId: string, scopes: string[]) {
    const key = "tk_" + [...crypto.getRandomValues(new Uint8Array(24))].map((x) => x.toString(16).padStart(2, "0")).join("");
    await h.store.putKey({ id: "key_" + key.slice(3, 11), accountId, hash: await sha256Hex(key), prefix: key.slice(0, 11), scopes, createdAt: h.clock.t });
    return key;
  }
  const mk = (token: string, body: unknown) => h.req("POST", "/siem/destinations", { token, body });
  const hecCfg = { url: "https://http-inputs-acme.splunkcloud.com", token: HEC_TOKEN, index: "main" };
  const sentCfg = { dce: "https://acme-dce.australiaeast-1.ingest.monitor.azure.com", dcr_immutable_id: DCR, tenant_id: GUID_T, client_id: GUID_C, client_secret: SECRET };
  return { h, store, events, push, net, siem, owner, apiKey, mk, hecCfg, sentCfg };
}

for (const kind of ["memory", "d1"] as const) {
  test(`[${kind}] pull feed: auth, scope, formats, cursor pages without gaps or repeats, tenant isolation`, async () => {
    const t = await setup(kind);
    const a = await t.owner("a@example.com.au"), b = await t.owner("b@example.com.au");
    for (let i = 1; i <= 5; i++) { await t.push(a.id, `evt_a${i}`); await t.push(b.id, `evt_b${i}`); }
    assert.equal((await t.h.req("GET", "/siem/feed")).status, 401);
    assert.equal((await t.h.req("GET", "/siem/feed", { token: a.session })).status, 401, "a session is not an API key");
    const noScope = await t.apiKey(a.id, ["scan:read"]);
    assert.equal((await t.h.req("GET", "/siem/feed", { token: noScope })).status, 403);
    const ka = await t.apiKey(a.id, ["siem:read"]);
    const seen: string[] = []; let after = 0;
    for (let page = 0; page < 5; page++) {
      t.h.clock.t += 11_000;
      const r = await t.h.req("GET", `/v1/siem/feed?after_seq=${after}&limit=2`, { token: ka });
      assert.equal(r.status, 200); assert.match(r.headers.get("content-type")!, /ndjson/);
      const lines = (await r.text()).split("\n").filter(Boolean).map((l) => JSON.parse(l));
      for (const e of lines) { assert.equal(e.account_id, a.id, "never another account's event"); seen.push(e.id); }
      const next = Number(r.headers.get("x-next-seq")); assert.ok(next >= after);
      if (!lines.length) { assert.equal(r.headers.get("x-has-more"), "false"); break; }
      assert.equal(next, lines[lines.length - 1].seq);
      assert.equal(r.headers.get("x-has-more"), page < 2 ? "true" : "false");
      after = next;
    }
    assert.deepEqual(seen, ["evt_a1", "evt_a2", "evt_a3", "evt_a4", "evt_a5"], "every event exactly once, in order");
    t.h.clock.t += 11_000;
    const cef = await t.h.req("GET", "/siem/feed?format=cef&limit=1", { token: ka });
    assert.match(cef.headers.get("content-type")!, /text\/plain/);
    assert.match(await cef.text(), /^CEF:0\|TITANOS\|Monitor\|1\|finding\.opened\|.*\|8\|rt=\d+ .*externalId=evt_a1 /);
  });
  test(`[${kind}] feed: bad params 400, rate limit 1 per 10 s per key, revoked key refused`, async () => {
    const t = await setup(kind); const a = await t.owner("a@example.com.au"); const k = await t.apiKey(a.id, ["siem:read"]);
    for (const q of ["format=xml", "after_seq=-1", "after_seq=abc", "limit=0", "limit=10001", "limit=1.5"]) { t.h.clock.t += 11_000; assert.equal((await t.h.req("GET", `/siem/feed?${q}`, { token: k })).status, 400, q); }
    t.h.clock.t += 11_000;
    assert.equal((await t.h.req("GET", "/siem/feed", { token: k })).status, 200);
    const again = await t.h.req("GET", "/siem/feed", { token: k });
    assert.equal(again.status, 429); assert.ok(Number(again.headers.get("retry-after")) >= 1);
    t.h.clock.t += 10_001; assert.equal((await t.h.req("GET", "/siem/feed", { token: k })).status, 200, "window passes");
    const k2 = await t.apiKey(a.id, ["siem:read"]); assert.equal((await t.h.req("GET", "/siem/feed", { token: k2 })).status, 200, "another key has its own window");
    const row = (await t.h.store.keysFor(a.id)).find((x) => x.id === "key_" + k2.slice(3, 11))!; await t.h.store.putKey({ ...row, revokedAt: t.h.clock.t });
    t.h.clock.t += 11_000; assert.equal((await t.h.req("GET", "/siem/feed", { token: k2 })).status, 401);
  });
  test(`[${kind}] feed: the 5 MB page cap cuts on a line boundary and says there is more`, async () => {
    const t = await setup(kind); const a = await t.owner("a@example.com.au"); const k = await t.apiKey(a.id, ["siem:read"]);
    const big = "z".repeat(60_000);
    for (let i = 0; i < 100; i++) await t.push(a.id, `evt_big${i}`, "finding.opened", { check: "dmarc", detail: big });
    const r = await t.h.req("GET", "/siem/feed?limit=100", { token: k });
    const txt = await r.text(); assert.ok(new TextEncoder().encode(txt).length <= 5 * 1024 * 1024);
    const lines = txt.split("\n").filter(Boolean); assert.ok(lines.length < 100 && lines.length > 10);
    lines.forEach((l) => JSON.parse(l));
    assert.equal(r.headers.get("x-has-more"), "true"); assert.equal(Number(r.headers.get("x-next-seq")), JSON.parse(lines.at(-1)!).seq);
  });

  test(`[${kind}] destinations: create, list, patch, delete, limit of 5, validation, secrets sealed and never returned`, async () => {
    const t = await setup(kind); const a = await t.owner("a@example.com.au"); const b = await t.owner("b@example.com.au");
    assert.equal((await t.h.req("GET", "/siem/destinations")).status, 401);
    const c = await t.mk(a.session, { kind: "splunk_hec", label: "Splunk prod", config: t.hecCfg });
    assert.equal(c.status, 201); const created = await t.h.j(c);
    assert.equal(created.kind, "splunk_hec"); assert.equal(created.host, "http-inputs-acme.splunkcloud.com"); assert.equal(created.index, "main");
    const sc = await t.mk(a.session, { kind: "sentinel", label: "Sentinel", config: t.sentCfg }); assert.equal(sc.status, 201);
    const everything = JSON.stringify([created, await t.h.j(await t.h.req("GET", "/siem/destinations", { token: a.session })), await t.h.j(sc)]);
    for (const secret of [HEC_TOKEN, SECRET, "tsl1."]) assert.ok(!everything.includes(secret), `response leaks ${secret}`);
    const stored = (await t.store.list(a.id)).map((r) => r.configSealed).join(); assert.ok(stored.startsWith("tsl1.") && !stored.includes(HEC_TOKEN) && !stored.includes(SECRET));
    // isolation: another account sees nothing and can change nothing
    assert.deepEqual((await t.h.j(await t.h.req("GET", "/siem/destinations", { token: b.session }))).destinations, []);
    assert.equal((await t.h.req("GET", `/siem/destinations/${created.id}`, { token: b.session })).status, 404);
    assert.equal((await t.h.req("PATCH", `/siem/destinations/${created.id}`, { token: b.session, body: { status: "paused" } })).status, 404);
    assert.equal((await t.h.req("DELETE", `/siem/destinations/${created.id}`, { token: b.session })).status, 404);
    assert.equal((await t.h.req("POST", `/siem/destinations/${created.id}/test`, { token: b.session })).status, 404);
    // validation
    const bad: [unknown, string][] = [
      [{ kind: "nope", label: "x", config: t.hecCfg }, "invalid_kind"], [{ kind: "splunk_hec", label: "", config: t.hecCfg }, "invalid_label"],
      [{ kind: "splunk_hec", label: "x", config: { ...t.hecCfg, url: "http://hec.example.com" } }, "https_required"], [{ kind: "splunk_hec", label: "x", config: { ...t.hecCfg, url: "https://169.254.169.254" } }, "ip_literal_not_allowed"],
      [{ kind: "splunk_hec", label: "x", config: { ...t.hecCfg, url: "https://localhost" } }, "host_not_allowed"], [{ kind: "splunk_hec", label: "x", config: { ...t.hecCfg, token: "" } }, "invalid_token"],
      [{ kind: "splunk_hec", label: "x", config: t.hecCfg, format: "cef" }, "invalid_format"], [{ kind: "splunk_hec", label: "x", config: null }, "invalid_config"],
      [{ kind: "sentinel", label: "x", config: { ...t.sentCfg, dce: "https://evil.example.com" } }, "host_not_allowed"], [{ kind: "sentinel", label: "x", config: { ...t.sentCfg, tenant_id: "../x" } }, "invalid_tenant"],
      [{ kind: "sentinel", label: "x", config: { ...t.sentCfg, dcr_immutable_id: "dcr-1" } }, "invalid_dcr"], [{ kind: "generic_ndjson", label: "x", config: { url: "https://example.com/in" }, format: "xml" }, "invalid_format"],
      [{ kind: "splunk_hec", label: "x", config: t.hecCfg, start: "later" }, "invalid_start"],
    ];
    for (const [body, code] of bad) { const r = await t.mk(a.session, body); assert.equal(r.status, 400, JSON.stringify(body)); assert.equal((await t.h.j(r)).error, code); }
    const p = await t.h.j(await t.h.req("PATCH", `/siem/destinations/${created.id}`, { token: a.session, body: { label: "Renamed", status: "paused" } }));
    assert.equal(p.label, "Renamed"); assert.equal(p.status, "paused");
    assert.equal((await t.h.req("PATCH", `/siem/destinations/${created.id}`, { token: a.session, body: { status: "failing" } })).status, 400);
    for (let i = 0; i < 3; i++) assert.equal((await t.mk(a.session, { kind: "generic_ndjson", label: "g" + i, config: { url: `https://collector${i}.example.com/in` } })).status, 201);
    const over = await t.mk(a.session, { kind: "generic_ndjson", label: "sixth", config: { url: "https://six.example.com" } }); assert.equal(over.status, 409); assert.equal((await t.h.j(over)).error, "destination_limit");
    assert.equal((await t.h.req("DELETE", `/siem/destinations/${created.id}`, { token: a.session })).status, 200);
    assert.equal((await t.mk(a.session, { kind: "generic_ndjson", label: "sixth", config: { url: "https://six.example.com" } })).status, 201, "a delete frees a slot");
    // a key with siem:manage can manage; one with only siem:read cannot
    const km = await t.apiKey(a.id, ["siem:manage"]), kr = await t.apiKey(a.id, ["siem:read"]);
    assert.equal((await t.h.req("GET", "/siem/destinations", { token: km })).status, 200); assert.equal((await t.h.req("GET", "/siem/destinations", { token: kr })).status, 403);
  });

  test(`[${kind}] splunk HEC pump: format, auth header, index, cursor only after 2xx, backoff, recovery, no history flood`, async () => {
    const t = await setup(kind); const a = await t.owner("a@example.com.au");
    await t.push(a.id, "evt_old");
    const d = await t.h.j(await t.mk(a.session, { kind: "splunk_hec", label: "s", config: t.hecCfg }));
    assert.equal(d.cursor_seq, 1, "a new destination starts at now, not at the start of history");
    for (let i = 1; i <= 3; i++) await t.push(a.id, `evt_${i}`);
    t.net.default = { status: 503, body: "server busy Splunk " + HEC_TOKEN };
    let r = await siemTick(t.siem);
    assert.deepEqual([r.destinations, r.sent, r.failed], [1, 0, 1]);
    let row = (await t.store.get(a.id, d.id))!;
    assert.equal(row.cursorSeq, 1, "failed batch: cursor stays"); assert.equal(row.status, "failing"); assert.equal(row.failures, 1);
    assert.match(row.lastError!, /splunk http 503/); assert.ok(!row.lastError!.includes(HEC_TOKEN), "error text carries no secret");
    assert.equal((await siemTick(t.siem)).destinations, 0, "backoff: not due yet");
    t.h.clock.t += 61_000; t.net.default = { status: 200, body: '{"text":"Success","code":0}' };
    r = await siemTick(t.siem); assert.equal(r.sent, 3);
    row = (await t.store.get(a.id, d.id))!; assert.equal(row.cursorSeq, 4); assert.equal(row.status, "active"); assert.equal(row.failures, 0); assert.equal(row.lastError, null); assert.equal(row.lastOkAt, t.h.clock.t);
    const call = t.net.hec().at(-1)!;
    assert.equal(call.url, "https://http-inputs-acme.splunkcloud.com/services/collector/event"); assert.equal(call.method, "POST");
    assert.equal(call.headers.authorization, `Splunk ${HEC_TOKEN}`);
    const objs = call.body.split("\n").map((l) => JSON.parse(l));
    assert.deepEqual(objs.map((o) => o.event.id), ["evt_1", "evt_2", "evt_3"], "retry resent the same events in order, nothing from before the cursor");
    assert.equal(objs[0].source, "titanos"); assert.equal(objs[0].sourcetype, "titanos:event"); assert.equal(objs[0].index, "main"); assert.equal(objs[0].host, "titanos.tech");
    assert.equal(objs[0].time, T0 / 1000);
    const before = t.net.calls.length; await siemTick(t.siem); assert.equal(t.net.calls.length, before, "caught up: nothing is sent");
    await t.push(a.id, "evt_4"); await siemTick(t.siem); assert.deepEqual(t.net.hec().at(-1)!.body.split("\n").map((l) => JSON.parse(l).event.id), ["evt_4"]);
    // paused destinations are skipped and keep their cursor
    await t.h.req("PATCH", `/siem/destinations/${d.id}`, { token: a.session, body: { status: "paused" } }); await t.push(a.id, "evt_5");
    const n = t.net.calls.length; await siemTick(t.siem); assert.equal(t.net.calls.length, n);
    // redirects are a failure, never followed
    await t.h.req("PATCH", `/siem/destinations/${d.id}`, { token: a.session, body: { status: "active" } }); t.net.default = { status: 302, body: "" };
    await siemTick(t.siem); row = (await t.store.get(a.id, d.id))!; assert.equal(row.cursorSeq, 5); assert.match(row.lastError!, /redirect refused/);
  });

  test(`[${kind}] pump: HTTP 413 splits the batch and still delivers everything once, in order`, async () => {
    const t = await setup(kind); const a = await t.owner("a@example.com.au");
    const d = await t.h.j(await t.mk(a.session, { kind: "splunk_hec", label: "s", config: t.hecCfg, start: "beginning" }));
    for (let i = 1; i <= 8; i++) await t.push(a.id, `evt_${i}`);
    t.net.handlers.push((c) => (c.body.split("\n").length > 3 ? { status: 413, body: "too large" } : undefined));
    const r = await siemTick(t.siem); assert.equal(r.sent, 8); assert.equal(r.failed, 0);
    const ok = t.net.hec().filter((c) => c.body.split("\n").length <= 3);
    assert.deepEqual(ok.flatMap((c) => c.body.split("\n").map((l) => JSON.parse(l).event.id)), Array.from({ length: 8 }, (_, i) => `evt_${i + 1}`));
    assert.equal((await t.store.get(a.id, d.id))!.cursorSeq, 8);
  });

  test(`[${kind}] pump: a failure in the second half of a split keeps the cursor after the first half only`, async () => {
    const t = await setup(kind); const a = await t.owner("a@example.com.au");
    const d = await t.h.j(await t.mk(a.session, { kind: "splunk_hec", label: "s", config: t.hecCfg, start: "beginning" }));
    for (let i = 1; i <= 4; i++) await t.push(a.id, `evt_${i}`);
    t.net.handlers.push((c) => { const ids = c.body.split("\n").map((l) => JSON.parse(l).event.id); if (ids.length > 2) return { status: 413, body: "" }; if (ids.includes("evt_4")) return { status: 500, body: "" }; return undefined; });
    const r = await siemTick(t.siem); assert.equal(r.failed, 1);
    assert.equal((await t.store.get(a.id, d.id))!.cursorSeq, 2, "events 1 and 2 were acknowledged, 3 and 4 will be resent");
  });

  test(`[${kind}] sentinel pump: Entra client-credentials token, Logs Ingestion URL and rows, secrets never in errors`, async () => {
    const t = await setup(kind); const a = await t.owner("a@example.com.au");
    const d = await t.h.j(await t.mk(a.session, { kind: "sentinel", label: "sent", config: t.sentCfg, start: "beginning" }));
    assert.equal(d.stream, "Custom-TitanosEvents_CL");
    await t.push(a.id, "evt_1", "finding.opened", { check: "spf", state: "WARN" }); await t.push(a.id, "evt_2", "scan.completed", { grade: "B" });
    t.net.handlers.push((c) => (c.url.includes("login.microsoftonline.com") ? { status: 200, body: JSON.stringify({ access_token: "tok_abc", expires_in: 3599, token_type: "Bearer" }) } : undefined));
    t.net.default = { status: 204, body: "" };
    assert.equal((await siemTick(t.siem)).sent, 2);
    const tokenCall = t.net.calls.find((c) => c.url.includes("login.microsoftonline.com"))!;
    assert.equal(tokenCall.url, `https://login.microsoftonline.com/${GUID_T}/oauth2/v2.0/token`);
    const form = new URLSearchParams(tokenCall.body);
    assert.equal(form.get("grant_type"), "client_credentials"); assert.equal(form.get("client_id"), GUID_C); assert.equal(form.get("client_secret"), SECRET); assert.equal(form.get("scope"), "https://monitor.azure.com//.default");
    const ing = t.net.calls.at(-1)!;
    assert.equal(ing.url, `https://acme-dce.australiaeast-1.ingest.monitor.azure.com/dataCollectionRules/${DCR}/streams/Custom-TitanosEvents_CL?api-version=2023-01-01`);
    assert.equal(ing.headers.authorization, "Bearer tok_abc");
    const rows = JSON.parse(ing.body); assert.equal(rows.length, 2);
    assert.deepEqual(Object.keys(rows[0]).sort(), ["AccountId", "ApiVersion", "Data", "Domain", "DomainId", "EventId", "EventType", "Seq", "TenantId", "TimeGenerated"]);
    assert.equal(rows[0].EventId, "evt_1"); assert.deepEqual(rows[0].Data, { check: "spf", state: "WARN" });
    // token failure: cursor stays, the client secret is not echoed into last_error
    await t.push(a.id, "evt_3"); t.net.handlers.unshift((c) => (c.url.includes("login.microsoftonline.com") ? { status: 401, body: `invalid_client ${SECRET} Bearer tok_abc` } : undefined));
    assert.equal((await siemTick(t.siem)).failed, 1);
    const row = (await t.store.get(a.id, d.id))!; assert.equal(row.cursorSeq, 2); assert.match(row.lastError!, /entra token http 401/); assert.ok(!row.lastError!.includes(SECRET) && !row.lastError!.includes("tok_abc"));
  });

  test(`[${kind}] generic NDJSON and CEF destinations, test button never moves the cursor, DNS guard refuses private answers`, async () => {
    const t = await setup(kind); const a = await t.owner("a@example.com.au");
    const g = await t.h.j(await t.mk(a.session, { kind: "generic_ndjson", label: "g", format: "cef", config: { url: "https://collector.example.com/in", authorization: "Bearer cust_token_1" }, start: "beginning" }));
    await t.push(a.id, "evt_1");
    const tr = await t.h.req("POST", `/siem/destinations/${g.id}/test`, { token: a.session }); assert.equal(tr.status, 200);
    assert.match(t.net.calls.at(-1)!.body, /^CEF:0\|TITANOS\|Monitor\|1\|titanos\.test\|SIEM destination test\|3\|/);
    assert.equal((await t.store.get(a.id, g.id))!.cursorSeq, 0, "test never touches the cursor");
    await siemTick(t.siem);
    const c = t.net.calls.at(-1)!; assert.equal(c.headers["content-type"], "text/plain; charset=utf-8"); assert.equal(c.headers.authorization, "Bearer cust_token_1"); assert.match(c.body, /externalId=evt_1 /);
    // DNS answers in a private range: refused before any send, cursor stays
    await t.push(a.id, "evt_2"); t.siem.resolve = async () => ["10.0.0.9"]; const before = t.net.calls.length;
    assert.equal((await siemTick(t.siem)).failed, 1);
    assert.equal(t.net.calls.length, before, "no request left the building");
    assert.equal((await t.store.get(a.id, g.id))!.cursorSeq, 1, "cursor stays after evt_1");
    assert.match((await t.store.get(a.id, g.id))!.lastError ?? "", /host_resolves_private/);
    const tr2 = await t.h.req("POST", `/siem/destinations/${g.id}/test`, { token: a.session }); assert.equal(tr2.status, 502); assert.match((await t.h.j(tr2)).error, /host_resolves_private/);
  });

  test(`[${kind}] overlapping ticks: a leased destination is skipped, an expired lease is taken over`, async () => {
    const t = await setup(kind); const a = await t.owner("a@example.com.au");
    const d = await t.h.j(await t.mk(a.session, { kind: "splunk_hec", label: "s", config: t.hecCfg, start: "beginning" })); await t.push(a.id, "evt_1");
    assert.ok(await t.store.claim(d.id, t.h.clock.t, t.h.clock.t + 120_000)); assert.equal((await siemTick(t.siem)).destinations, 0);
    t.h.clock.t += 121_000; assert.equal((await siemTick(t.siem)).sent, 1);
  });
}

test("seal keys absent: creating a destination fails closed with 503 and stores nothing", async () => {
  const t = await setup("memory"); const a = await t.owner("a@example.com.au");
  t.siem.seal = () => { throw new SealError("seal_keys_unavailable"); };
  const r = await t.mk(a.session, { kind: "splunk_hec", label: "s", config: t.hecCfg });
  assert.equal(r.status, 503); assert.equal((await t.h.j(r)).error, "siem_seal_unavailable"); assert.equal(await t.store.count(a.id), 0);
});
test("a sealed config copied onto another destination row cannot be opened (AAD binds account and id)", async () => {
  const t = await setup("memory"); const a = await t.owner("a@example.com.au"); const b = await t.owner("b@example.com.au");
  const d = await t.h.j(await t.mk(a.session, { kind: "splunk_hec", label: "s", config: t.hecCfg }));
  const row = (await t.store.get(a.id, d.id))!; await t.store.put({ ...row, id: "sd_stolen", accountId: b.id, cursorSeq: 0 });
  await t.push(b.id, "evt_b1"); const r = await siemTick(t.siem);
  assert.ok(r.failed >= 1); assert.equal(t.net.hec().length, 0, "nothing was sent with a transplanted secret");
});
test("no siem deps wired: every siem route answers 503, other paths are untouched", async () => {
  const h = make(); const s = await h.login("a@example.com.au");
  assert.equal((await h.req("GET", "/siem/feed")).status, 503); assert.equal((await h.req("GET", "/siem/destinations", { token: s.session })).status, 503);
  assert.equal((await h.req("GET", "/me", { token: s.session })).status, 200);
});
test("source scan: only src/siem/http.ts may call fetch, and no secret is logged", () => {
  const dir = fileURLToPath(new URL("../src/siem/", import.meta.url));
  for (const f of readdirSync(dir)) {
    const src = readFileSync(dir + f, "utf8").replace(/\/\/.*$/gm, "");
    if (f !== "http.ts") assert.ok(!/\bfetch\s*\(/.test(src), `${f} calls fetch`);
    assert.ok(!/console\.(log|error|warn|info)/.test(src), `${f} logs`);
  }
});
