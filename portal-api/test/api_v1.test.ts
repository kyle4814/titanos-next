// REST API v1 (lane w52/api): auth and scopes, tenant isolation, conformance of real responses to the OpenAPI document, pagination,
// idempotency, rate limits, keys v2 (name, expiry, domain and IP allow-lists), D1 parity. Everything runs against the real handler.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { make } from "./harness.ts";
import { MemoryZone } from "../src/owner/dnsw.ts";
import { MemoryOwnerStore } from "../src/owner/engine.ts";
import { healthy } from "./owner_harness.ts";
import { OPS } from "../src/api/ops.ts";
import { SCHEMAS } from "../src/api/schemas.ts";
import { validate } from "../src/api/validate.ts";
import { buildSpec, specJson } from "../src/api/spec.ts";
import { ALL_KEY_SCOPES, API_SCOPES, DOMAIN_SCOPABLE, KEY_PRESETS } from "../src/api/scopes.ts";
import { resetRateLimits, take, RATE_LIMITS } from "../src/api/ratelimit.ts";
import { ipAllowed, validIpEntry } from "../src/api/ip.ts";
import { paginate } from "../src/api/ops.ts";

type H = ReturnType<typeof make>;
const ROOT = fileURLToPath(new URL("../..", import.meta.url));

async function rig(domain = "acme.com.au", h: H = make()) {
  resetRateLimits();
  const zone = new MemoryZone(healthy(domain));
  zone.world.txt![domain] = ["v=spf1 include:_spf.google.com ~all"];
  h.deps.owner = { store: new MemoryOwnerStore(), doh: () => zone.doh, zones: { zoneFor: (x) => (x === domain ? zone : undefined) } };
  const me = await h.login(`owner@${domain}`);
  const { d } = await h.verifiedDomain(me.session, domain);
  return { h, zone, me, id: d.id as string, domain };
}
const mint = async (h: H, session: string, scopes: readonly string[], extra: Record<string, unknown> = {}) => {
  const r = await h.req("POST", "/keys", { token: session, body: { scopes, ...extra } });
  return { status: r.status, ...(await h.j(r)) } as any;
};
const v1 = (h: H, key: string | undefined, method: string, path: string, o: { body?: unknown; headers?: Record<string, string> } = {}) => h.req(method, "/v1" + path, { token: key, ...o });
const conform = (opId: string, body: unknown) => {
  const op = OPS.find((o) => o.id === opId)!;
  const errs = validate(op.response as any, body, { schemas: SCHEMAS });
  assert.deepEqual(errs, [], `${opId} response does not match the spec`);
};
const FULL = KEY_PRESETS.full;

// ---------- the document ----------
test("spec: public, OpenAPI 3.1, generated from the operation table, and the committed site copies match it byte for byte", async () => {
  const h = make();
  const r = await v1(h, undefined, "GET", "/openapi.json");
  assert.equal(r.status, 200);
  const doc = await h.j(r);
  assert.equal(doc.openapi, "3.1.0");
  assert.deepEqual(doc, JSON.parse(JSON.stringify(buildSpec())));
  assert.equal(readFileSync(ROOT + "lib/openapi_v1.json", "utf8"), specJson(), "lib/openapi_v1.json drifted: run portal-api/scripts/openapi_emit.ts");
  assert.equal(readFileSync(ROOT + "public/openapi/titanos.v1.json", "utf8"), specJson(), "public copy drifted");
  assert.equal((await v1(h, undefined, "POST", "/openapi.json")).status, 405);
});
test("spec: every operation has a handler, a unique id, a scope the key allow-list knows, and a documented path", () => {
  const ids = new Set<string>(), seen = new Set<string>();
  const doc: any = buildSpec();
  for (const o of OPS) {
    assert.equal(typeof o.handler, "function"); assert.ok(!ids.has(o.id), `duplicate id ${o.id}`); ids.add(o.id);
    assert.ok(ALL_KEY_SCOPES.includes(o.scope), `${o.id} uses unknown scope ${o.scope}`);
    const k = `${o.method} ${o.path}`; assert.ok(!seen.has(k), `duplicate route ${k}`); seen.add(k);
    const sp = doc.paths[o.path.replace(/^\/v1/, "")]?.[o.method.toLowerCase()];
    assert.equal(sp?.operationId, o.id); assert.deepEqual(sp["x-scopes"], [o.scope]);
    assert.ok(sp.responses[String(o.ok)], `${o.id} documents its success status`);
    if (o.idempotent) assert.ok(sp.parameters.some((p: any) => p.name === "Idempotency-Key"));
    for (const p of o.path.matchAll(/\{(\w+)\}/g)) assert.ok(o.params.some((x) => x.in === "path" && x.name === p[1]), `${o.id} declares {${p[1]}}`);
  }
  for (const s of API_SCOPES) assert.ok(ALL_KEY_SCOPES.includes(s));
  assert.equal(JSON.stringify(doc).match(/[–—]/), null, "no em or en dashes");
});

// ---------- auth ----------
test("auth: no credential, bad key, revoked key, deleted account and a session-less ss_ token are 401 problem+json with a request id", async () => {
  const { h, me } = await rig();
  for (const tok of [undefined, "tk_" + "0".repeat(48), "tk_short", "ss_nothex", "junk"]) {
    const r = await v1(h, tok, "GET", "/me");
    assert.equal(r.status, 401, String(tok));
    assert.match(r.headers.get("content-type")!, /^application\/problem\+json/);
    assert.match(r.headers.get("www-authenticate")!, /^Bearer/);
    const b = await h.j(r); assert.equal(b.code, "unauthenticated"); assert.equal(b.status, 401); assert.equal(b.request_id, r.headers.get("x-request-id"));
  }
  const k = await mint(h, me.session, ["account:read"]);
  assert.equal((await v1(h, k.key, "GET", "/me")).status, 200);
  await h.req("DELETE", `/keys/${k.id}`, { token: me.session });
  assert.equal((await v1(h, k.key, "GET", "/me")).status, 401, "revoked");
  const other = await h.login("gone@example.com.au"); const k2 = await mint(h, other.session, ["account:read"]);
  await h.req("DELETE", "/account", { token: other.session, body: { confirm: "DELETE" } });
  assert.equal((await v1(h, k2.key, "GET", "/me")).status, 401, "deleted account");
});
test("auth: a session holds every REST scope; GET /me says how you are authenticated", async () => {
  const { h, me, id } = await rig();
  const m = await h.j(await v1(h, me.session, "GET", "/me")); conform("getMe", m);
  assert.equal(m.auth.via, "session"); assert.equal(m.auth.keyId, null);
  assert.equal((await v1(h, me.session, "GET", `/domains/${id}`)).status, 200);
});
test("scopes: a key with only agent-door scopes cannot call REST (403 insufficient_scope naming the scope), except the account reads", async () => {
  const { h, me, id } = await rig();
  const k = await mint(h, me.session, ["catalogue:read", "scan:read", "credits:read"]);
  const r = await v1(h, k.key, "GET", "/domains");
  assert.equal(r.status, 403);
  assert.match(r.headers.get("www-authenticate")!, /insufficient_scope.*domains:read/);
  const b = await h.j(r); assert.equal(b.code, "insufficient_scope"); assert.equal(b.needs, "domains:read");
  assert.equal((await v1(h, k.key, "GET", `/domains/${id}/report`)).status, 403);
  const acct = await mint(h, me.session, ["account:read"]);
  assert.equal((await v1(h, acct.key, "GET", "/me")).status, 200);
  assert.equal((await v1(h, acct.key, "GET", "/domains")).status, 403);
});
test("scopes: generated matrix. Every operation refuses a key holding every scope except its own, and lets through a key holding only its own", async () => {
  const { h, me, id } = await rig();
  const fill = (p: string) => p.replace("{id}", id).replace("{check}", "SPF").replace("{fixId}", "fix_none").replace(/^\/v1/, "");
  for (const o of OPS) {
    const without = await mint(h, me.session, ALL_KEY_SCOPES.filter((s) => s !== o.scope));
    const only = await mint(h, me.session, [o.scope]);
    assert.equal(without.status, 201, "mint without " + o.scope);
    const body = o.id === "addDomain" ? { domain: "matrix-test.example.com.au" } : undefined;
    const no = await v1(h, without.key, o.method, fill(o.path), { body });
    assert.equal(no.status, 403, `${o.id} with every other scope`);
    const nb = await h.j(no); assert.equal(nb.code, "insufficient_scope"); assert.equal(nb.needs, o.scope);
    const yes = await v1(h, only.key, o.method, fill(o.path), { body });
    assert.ok(yes.status !== 401 && !(yes.status === 403 && (await h.j(yes)).code === "insufficient_scope"), `${o.id} with only ${o.scope} got ${yes.status}`);
    await h.req("DELETE", `/keys/${without.id}`, { token: me.session }); await h.req("DELETE", `/keys/${only.id}`, { token: me.session });
  }
});
test("keys: creating or changing keys never works with a key, only a session", async () => {
  const { h, me } = await rig();
  const k = await mint(h, me.session, FULL);
  assert.equal((await h.req("POST", "/keys", { token: k.key, body: { scopes: FULL } })).status, 401);
  assert.equal((await h.req("PATCH", `/keys/${k.id}`, { token: k.key, body: { capDaily: 100000 } })).status, 401);
  assert.equal((await h.req("DELETE", `/keys/${k.id}`, { token: k.key })).status, 401);
  assert.equal((await v1(h, k.key, "POST", "/keys")).status, 404, "no /v1/keys route exists");
});

// ---------- the real flow, every response checked against the spec ----------
test("flow: add, verify, scan, findings with proof, one-tap fix, report, undo; every response matches the OpenAPI schema", async () => {
  const { h, zone, me, id, domain } = await rig();
  const k = await mint(h, me.session, FULL);
  const list = await h.j(await v1(h, k.key, "GET", "/domains")); conform("listDomains", list);
  assert.equal(list.data.length, 1); assert.equal(list.data[0].verified, true); assert.equal(list.next_cursor, null);
  const one = await h.j(await v1(h, k.key, "GET", `/domains/${id}`)); conform("getDomain", one); assert.equal(one.domain, domain);
  const sc = await v1(h, k.key, "POST", `/domains/${id}/scans`); assert.equal(sc.status, 200);
  const scan = await h.j(sc); conform("runScan", scan);
  const spf = scan.findings.find((f: any) => f.check === "SPF"); assert.equal(spf.state, "OPEN"); assert.ok(scan.openFindings >= 1);
  const hist = await h.j(await v1(h, k.key, "GET", `/domains/${id}/scans`)); conform("listScans", hist); assert.equal(hist.data.length, 1);
  const open = await h.j(await v1(h, k.key, "GET", `/domains/${id}/findings?state=OPEN,REGRESSED`)); conform("listDomainFindings", open);
  assert.ok(open.data.some((f: any) => f.check === "SPF")); assert.ok(open.data.every((f: any) => ["OPEN", "REGRESSED"].includes(f.state)));
  const all = await h.j(await v1(h, k.key, "GET", "/findings")); conform("listFindings", all); assert.ok(all.data.length >= open.data.length);
  assert.equal((await v1(h, k.key, "GET", `/domains/${id}/findings?state=BOGUS`)).status, 400);
  const fx = await v1(h, k.key, "POST", `/domains/${id}/findings/SPF/fix`); assert.equal(fx.status, 200);
  const fixed = await h.j(fx); conform("fixFinding", fixed);
  assert.equal(fixed.result, "proven"); assert.equal(fixed.finding.state, "PROVEN_FIXED"); assert.ok(fixed.fixId);
  assert.deepEqual(zone.world.txt![domain], ["v=spf1 include:_spf.google.com -all"]);
  const rep = await h.j(await v1(h, k.key, "GET", `/domains/${id}/report`)); conform("getReport", rep);
  const md = await v1(h, k.key, "GET", `/domains/${id}/report?format=md`);
  assert.match(md.headers.get("content-type")!, /^text\/markdown/); assert.match(await md.text(), /SPF: PROVEN_FIXED/);
  assert.equal((await v1(h, k.key, "GET", `/domains/${id}/report?format=pdf`)).status, 400);
  const un = await v1(h, k.key, "POST", `/domains/${id}/fixes/${fixed.fixId}/undo`); assert.equal(un.status, 200);
  const undone = await h.j(un); conform("undoFix", undone); assert.equal(undone.findings.find((f: any) => f.check === "SPF").state, "REGRESSED");
  const again = await v1(h, k.key, "POST", `/domains/${id}/fixes/${fixed.fixId}/undo`); assert.equal(again.status, 409);
  assert.equal((await h.j(again)).code.length > 0, true);
  const usage = await h.j(await v1(h, k.key, "GET", "/usage")); conform("getUsage", usage);
  assert.equal(usage.rate.scan.limit, RATE_LIMITS.scan); assert.ok(usage.rate.scan.remaining < RATE_LIMITS.scan);
  // a second manual scan inside the minute is the existing 429, surfaced as a problem
  const fast = await v1(h, k.key, "POST", `/domains/${id}/scans`); assert.equal(fast.status, 429); assert.equal((await h.j(fast)).code, "scan_too_soon");
});
test("flow: add a domain returns the TXT proof, verify is 422 until the record exists and never marks a domain verified without it", async () => {
  resetRateLimits();
  const h = make(); const me = await h.login("new@example.com.au"); const k = await mint(h, me.session, FULL);
  const add = await v1(h, k.key, "POST", "/domains", { body: { domain: "Fresh.Example.com.au" } }); assert.equal(add.status, 201);
  const d = await h.j(add); conform("addDomain", d); assert.equal(d.domain, "fresh.example.com.au"); assert.equal(d.verified, false); assert.equal(d.record.type, "TXT");
  const v = await v1(h, k.key, "POST", `/domains/${d.id}/verify`); assert.equal(v.status, 422); assert.equal((await h.j(v)).code, "txt_record_not_found");
  assert.equal((await v1(h, k.key, "POST", `/domains/${d.id}/scans`)).status, 403, "unverified domains cannot be scanned");
  h.dns.zone[d.record.name] = [d.record.value];
  const ok = await h.j(await v1(h, k.key, "POST", `/domains/${d.id}/verify`)); conform("verifyDomain", ok); assert.equal(ok.verified, true);
  assert.equal((await v1(h, k.key, "POST", "/domains", { body: { domain: "not a domain" } })).status, 400);
});
test("flow: a fix with no DNS connector is a 409 problem carrying the guided plan, and writes nothing", async () => {
  const { h, zone, me } = await rig();
  const { d } = await h.verifiedDomain(me.session, "nozone.com.au");
  const k = await mint(h, me.session, FULL);
  await v1(h, k.key, "POST", `/domains/${d.id}/scans`);
  const r = await v1(h, k.key, "POST", `/domains/${d.id}/findings/SPF/fix`);
  assert.equal(r.status, 409); const b = await h.j(r);
  assert.ok(["no_zone", "finding_not_open"].includes(b.code), b.code); assert.equal(typeof b.detail, "string");
  assert.equal(zone.writes.length, 0);
  assert.equal((await v1(h, k.key, "POST", `/domains/${d.id}/findings/NOPE/fix`)).status, 404);
  assert.equal((await v1(h, k.key, "POST", `/domains/${d.id}/findings/../fix`)).status, 404);
  assert.equal((await v1(h, k.key, "POST", `/domains/${d.id}/findings/spf1/fix`)).status, 400);
});

// ---------- tenant isolation ----------
test("isolation: another account's key gets 404 on every id route and sees nothing; the zone is never written", async () => {
  const { h, zone, id } = await rig();
  const evil = await h.login("intruder@evil.com.au"); const k = await mint(h, evil.session, ALL_KEY_SCOPES);
  for (const o of OPS.filter((x) => x.path.includes("{id}"))) {
    const p = o.path.replace("{id}", id).replace("{check}", "SPF").replace("{fixId}", "fix_1").replace(/^\/v1/, "");
    const r = await v1(h, k.key, o.method, p);
    assert.equal(r.status, 404, `${o.id}: ${r.status}`);
    assert.doesNotMatch(JSON.stringify(await h.j(r)), /acme/);
  }
  assert.equal(zone.writes.length, 0);
  assert.deepEqual((await h.j(await v1(h, k.key, "GET", "/domains"))).data, []);
  assert.deepEqual((await h.j(await v1(h, k.key, "GET", "/findings"))).data, []);
});

// ---------- keys v2 ----------
test("keys v2: name, expiry, domain allow-list and IP allow-list are validated and listed; secrets never come back", async () => {
  const { h, me, id } = await rig();
  const ok = await mint(h, me.session, ["domains:read"], { name: "Reporting script", expiresInDays: 30, domainIds: [id], ipAllow: ["203.0.113.0/24", "2001:db8::1"] });
  assert.equal(ok.status, 201); assert.equal(ok.name, "Reporting script"); assert.deepEqual(ok.domainIds, [id]); assert.equal(ok.expiresAt, h.deps.now() + 30 * 86_400_000);
  const list = await h.j(await h.req("GET", "/keys", { token: me.session }));
  const row = list.keys.find((x: any) => x.id === ok.id);
  assert.equal(row.name, "Reporting script"); assert.equal(row.expired, false); assert.equal(row.lastUsedAt, null); assert.deepEqual(row.ipAllow, ["203.0.113.0/24", "2001:db8::1"]);
  assert.doesNotMatch(JSON.stringify(list), /tk_[0-9a-f]{48}/);
  for (const bad of [{ name: "" }, { name: "x".repeat(61) }, { name: "<script>" }, { expiresInDays: 0 }, { expiresInDays: 731 }, { expiresInDays: 1.5 }, { domainIds: [] }, { domainIds: ["dom_not_mine"] }, { domainIds: [5] }, { ipAllow: [] }, { ipAllow: ["not an ip"] }, { ipAllow: ["10.0.0.1/33"] }, { ipAllow: ["999.1.1.1"] }]) {
    const r = await mint(h, me.session, ["domains:read"], bad); assert.equal(r.status, 400, JSON.stringify(bad));
  }
  assert.equal((await mint(h, me.session, ["admin"])).status, 400, "admin is never a scope");
  assert.equal((await mint(h, me.session, [...ALL_KEY_SCOPES, "domains:read", "x"])).status, 400);
  const plain = await mint(h, me.session, ["domains:read"]);   // old shape still works
  assert.equal(plain.name, null); assert.equal(plain.expiresAt, null);
});
test("keys v2: expiry refuses the key on REST and MCP, and last_used is stamped at most once per 10 minutes", async () => {
  const { h, me } = await rig();
  const k = await mint(h, me.session, ["account:read"], { expiresInDays: 1 });
  const used = async () => (await h.j(await h.req("GET", "/keys", { token: me.session }))).keys.find((x: any) => x.id === k.id);
  const t0 = h.deps.now();
  assert.equal((await v1(h, k.key, "GET", "/me")).status, 200); assert.equal((await used()).lastUsedAt, t0);
  h.clock.t += 5 * 60_000; assert.equal((await v1(h, k.key, "GET", "/me")).status, 200); assert.equal((await used()).lastUsedAt, t0, "no second write inside 10 minutes");
  h.clock.t += 6 * 60_000; assert.equal((await v1(h, k.key, "GET", "/me")).status, 200); assert.equal((await used()).lastUsedAt, h.deps.now());
  h.clock.t += 2 * 86_400_000;
  assert.equal((await v1(h, k.key, "GET", "/me")).status, 401);
  assert.equal((await h.req("POST", "/mcp", { token: k.key, body: { jsonrpc: "2.0", id: 1, method: "ping" } })).status, 401);
  assert.equal((await used()).expired, true);
});
test("keys v2: an IP allow-list is enforced on REST and MCP; no address header fails closed", async () => {
  const { h, me } = await rig();
  const k = await mint(h, me.session, ["account:read"], { ipAllow: ["203.0.113.0/24", "2001:db8::1"] });
  const ip = (a?: string) => (a ? { "cf-connecting-ip": a } : {});
  assert.equal((await v1(h, k.key, "GET", "/me")).status, 401, "no address");
  assert.equal((await v1(h, k.key, "GET", "/me", { headers: ip("203.0.113.9") })).status, 200);
  assert.equal((await v1(h, k.key, "GET", "/me", { headers: ip("203.0.114.1") })).status, 401);
  assert.equal((await v1(h, k.key, "GET", "/me", { headers: ip("2001:DB8::1") })).status, 200);
  const rpc = (a?: string) => h.req("POST", "/mcp", { token: k.key, body: { jsonrpc: "2.0", id: 1, method: "ping" }, headers: ip(a) });
  assert.equal((await rpc()).status, 401); assert.equal((await rpc("198.51.100.1")).status, 401); assert.equal((await rpc("203.0.113.200")).status, 200);
  assert.equal(ipAllowed("10.1.2.3", ["10.0.0.0/8"]), true); assert.equal(ipAllowed("11.1.2.3", ["10.0.0.0/8"]), false); assert.equal(ipAllowed("1.2.3.4", ["0.0.0.0/0"]), true);
  assert.equal(validIpEntry("1.2.3.4/32"), true); assert.equal(validIpEntry("1.2.3.4/"), false); assert.equal(validIpEntry("1.2.3.4/8/9"), false);
});
test("keys v2: a domain allow-list narrows lists, hides other domains and forbids adding domains", async () => {
  const { h, me, id } = await rig();
  const extra = await h.j(await h.req("POST", "/domains", { token: me.session, body: { domain: "second.example.com.au" } }));
  const k = await mint(h, me.session, FULL.filter((x) => DOMAIN_SCOPABLE.includes(x)), { domainIds: [id] });
  const l = await h.j(await v1(h, k.key, "GET", "/domains")); assert.deepEqual(l.data.map((x: any) => x.id), [id]);
  const r = await v1(h, k.key, "GET", `/domains/${extra.id}`); assert.equal(r.status, 403); assert.equal((await h.j(r)).code, "domain_not_allowed");
  assert.equal((await v1(h, k.key, "POST", `/domains/${extra.id}/verify`)).status, 403);
  assert.equal((await v1(h, k.key, "POST", "/domains", { body: { domain: "third.example.com.au" } })).status, 403);
  assert.equal((await v1(h, k.key, "GET", `/domains/${id}`)).status, 200);
  const unrestricted = await mint(h, me.session, FULL);
  assert.equal((await h.j(await v1(h, unrestricted.key, "GET", "/domains"))).data.length, 2);
});

test("rev-sec: a key with a domain allow-list can hold only scopes whose routes enforce it, and cannot call the agent door", async () => {
  const { h, me, id } = await rig();
  for (const scope of ["siem:read", "siem:manage", "webhooks:manage", "integrations:manage", "dns:manage", "exports:read", "imports:write", "events:read", "billing:read", "tenant:read", "catalogue:read", "scan:read"]) {
    const r = await mint(h, me.session, ["domains:read", scope], { domainIds: [id] });
    assert.equal(r.status, 400, scope); assert.equal(r.error, "scope_not_domain_scopable", scope);
  }
  assert.equal((await mint(h, me.session, FULL, { domainIds: [id] })).status, 400, "the full preset is not a restricted key");
  assert.equal((await mint(h, me.session, ["domains:read", "findings:read"], { domainIds: [id] })).status, 201);
  // the same scopes without an allow-list are unchanged
  assert.equal((await mint(h, me.session, ["siem:read", "webhooks:manage"])).status, 201);
  // belt and braces: a restricted key (forged straight into the store) is refused by the agent door and lists no tools
  const k = await mint(h, me.session, ["catalogue:read"]);
  const agent = (h.store as any).agent; const row = await agent.keyById(k.id); await agent.putKey({ ...row, domainIds: [id] });
  const call = await h.j(await h.req("POST", "/mcp", { token: k.key, body: { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "catalogue_list", arguments: {} } } }));
  assert.equal(call.result.structuredContent.error, "domain_restricted_key");
  const list = await h.j(await h.req("POST", "/mcp", { token: k.key, body: { jsonrpc: "2.0", id: 2, method: "tools/list" } }));
  assert.deepEqual(list.result.tools, []);
});

// ---------- protocol behaviour ----------
test("pagination: limit and opaque cursor walk every row once, with no gap or repeat; bad values are 400", async () => {
  resetRateLimits();
  const h = make(); const me = await h.login("pages@example.com.au"); const k = await mint(h, me.session, FULL);
  for (let i = 0; i < 5; i++) assert.equal((await v1(h, k.key, "POST", "/domains", { body: { domain: `p${i}.example.com.au` } })).status, 201);
  const seen: string[] = []; let cursor: string | null = null, pages = 0;
  do {
    const r: any = await h.j(await v1(h, k.key, "GET", `/domains?limit=2${cursor ? `&cursor=${cursor}` : ""}`)); conform("listDomains", r);
    seen.push(...r.data.map((x: any) => x.domain)); cursor = r.next_cursor; pages++;
  } while (cursor && pages < 10);
  assert.equal(pages, 3); assert.deepEqual(seen, [...new Set(seen)]); assert.equal(seen.length, 5);
  for (const q of ["limit=0", "limit=101", "limit=x", "limit=1.5", "cursor=%%%", "cursor=" + btoa('{"o":-1}'), "cursor=" + btoa("nope")]) assert.equal((await v1(h, k.key, "GET", `/domains?${q}`)).status, 400, q);
  assert.deepEqual(paginate([1, 2, 3], new URLSearchParams("limit=5")), { data: [1, 2, 3], next_cursor: null });
});
test("idempotency: same key replays the first answer, a different request is 422, a failed call releases the key, a race runs once", async () => {
  resetRateLimits();
  const h = make(); const me = await h.login("idem@example.com.au"); const k = await mint(h, me.session, FULL);
  const post = (body: unknown, key?: string) => v1(h, k.key, "POST", "/domains", { body, headers: key ? { "idempotency-key": key } : {} });
  const a = await post({ domain: "idem.example.com.au" }, "key-1"); assert.equal(a.status, 201); assert.equal(a.headers.get("idempotent-replayed"), null);
  const aj = await h.j(a);
  const b = await post({ domain: "idem.example.com.au" }, "key-1"); assert.equal(b.status, 201); assert.equal(b.headers.get("idempotent-replayed"), "true"); assert.deepEqual(await h.j(b), aj);
  const c = await post({ domain: "other.example.com.au" }, "key-1"); assert.equal(c.status, 422); assert.equal((await h.j(c)).code, "idempotency_key_reuse");
  assert.equal((await post({ domain: "idem.example.com.au" }, "bad key!")).status, 400);
  assert.equal((await post({ domain: "idem.example.com.au" }, "x".repeat(65))).status, 400);
  // a failure is not remembered: the same key can be retried once the record exists
  const v = (kk: string) => v1(h, k.key, "POST", `/domains/${aj.id}/verify`, { headers: { "idempotency-key": kk } });
  assert.equal((await v("v-1")).status, 422); assert.equal((await v("v-1")).status, 422);
  h.dns.zone[aj.record.name] = [aj.record.value];
  assert.equal((await v("v-1")).status, 200);
  // two at once with one key: exactly one domain is created
  const [x, y] = await Promise.all([post({ domain: "race.example.com.au" }, "race-1"), post({ domain: "race.example.com.au" }, "race-1")]);
  assert.ok([x.status, y.status].every((s) => s === 201 || s === 409), `${x.status} ${y.status}`);
  const domains = (await h.j(await v1(h, k.key, "GET", "/domains"))).data.filter((d: any) => d.domain === "race.example.com.au");
  assert.equal(domains.length, 1);
  // 24 h later the key is free again
  h.clock.t += 25 * 3_600_000; assert.equal((await post({ domain: "other.example.com.au" }, "key-1")).status, 201);
});
test("rate limits: a window per key and class, headers on every answer, 429 with Retry-After, a fresh window after 60 s, other keys unaffected", async () => {
  const { h, me } = await rig();
  const a = await mint(h, me.session, FULL), b = await mint(h, me.session, FULL);
  let last: Response | undefined;
  for (let i = 0; i < RATE_LIMITS.write; i++) { last = await v1(h, a.key, "POST", "/domains/nope/verify"); assert.equal(last.status, 404); }
  assert.equal(last!.headers.get("ratelimit-limit"), String(RATE_LIMITS.write));
  const over = await v1(h, a.key, "POST", "/domains/nope/verify");
  assert.equal(over.status, 429); assert.equal((await h.j(over)).code, "rate_limited");
  assert.equal(over.headers.get("ratelimit-remaining"), "0"); assert.ok(Number(over.headers.get("retry-after")) >= 1); assert.match(over.headers.get("content-type")!, /problem\+json/);
  assert.equal((await v1(h, a.key, "GET", "/me")).status, 200, "read class is separate from write class");
  assert.equal((await v1(h, b.key, "POST", "/domains/nope/verify")).status, 404, "another key has its own window");
  h.clock.t += 61_000; assert.equal((await v1(h, a.key, "POST", "/domains/nope/verify")).status, 404);
  resetRateLimits(); assert.equal(take("k", "scan", 0).allowed, true);
  for (let i = 1; i < RATE_LIMITS.scan; i++) take("k", "scan", 0);
  assert.equal(take("k", "scan", 1000).allowed, false); assert.equal(take("k", "scan", 60_000).allowed, true);
});
test("protocol: unknown route 404, wrong method 405 with Allow, bad JSON 400, wrong content type 415, bad body 400 with reasons, oversize 413", async () => {
  const { h, me } = await rig(); const k = await mint(h, me.session, FULL);
  const nf = await v1(h, undefined, "GET", "/nothing"); assert.equal(nf.status, 404); assert.equal((await h.j(nf)).code, "not_found");
  const mna = await v1(h, undefined, "DELETE", "/domains"); assert.equal(mna.status, 405); assert.equal(mna.headers.get("allow"), "GET, POST");
  const raw = (body: string, ct = "application/json") => fetchRaw(h, k.key, body, ct);
  assert.equal((await raw("{bad")).status, 400);
  assert.equal((await raw('{"domain":"a.example.com.au"}', "text/plain")).status, 415);
  const bad = await raw('{"domain":5,"extra":1}'); assert.equal(bad.status, 400); const bb = await h.j(bad); assert.equal(bb.code, "invalid_request"); assert.ok(bb.errors.length >= 1);
  assert.equal((await raw(JSON.stringify({ domain: "a".repeat(70_000) }))).status, 413);
  assert.equal((await v1(h, k.key, "POST", "/me")).status, 405);
});
async function fetchRaw(h: H, key: string, body: string, ct: string) {
  const { handle } = await import("../src/index.ts");
  return handle(new Request("https://api.test/v1/domains", { method: "POST", headers: { authorization: `Bearer ${key}`, "content-type": ct }, body }), { TITANOS_SITE_ORIGIN: "https://titanos.tech" }, h.deps);
}
test("headers: every answer carries x-request-id and the security headers; CORS is never a wildcard and /v1 never answers a preflight", async () => {
  const { h, me, id } = await rig(); const k = await mint(h, me.session, FULL);
  for (const [m, p, tok] of [["GET", "/me", k.key], ["GET", "/me", undefined], ["GET", "/zzz", undefined], ["GET", `/domains/${id}`, k.key], ["GET", "/openapi.json", undefined]] as const) {
    const r = await v1(h, tok, m, p);
    assert.match(r.headers.get("x-request-id")!, /^req_/); assert.match(r.headers.get("cache-control")!, /no-store/); assert.equal(r.headers.get("x-content-type-options"), "nosniff");
    assert.notEqual(r.headers.get("access-control-allow-origin"), "*");
  }
  assert.equal((await v1(h, k.key, "OPTIONS", "/me")).status, 204, "the shared OPTIONS handler answers before /v1 and adds no wildcard");
});

// ---------- D1 parity ----------
test("D1: the new key columns round-trip through the D1 adapter and authenticate REST", async () => {
  const { h, me, id: domId } = await rig("d1acme.com.au", make({ d1: true }));
  const k = await mint(h, me.session, ["account:read", "domains:read"], { name: "d1 key", expiresInDays: 5, domainIds: [domId], ipAllow: ["203.0.113.0/24"] });
  assert.equal(k.status, 201);
  const agent = (h.store as any).agent;
  const row = await agent.keyById(k.id);
  assert.equal(row.name, "d1 key"); assert.deepEqual(row.domainIds, [domId]); assert.deepEqual(row.ipAllow, ["203.0.113.0/24"]); assert.equal(row.expiresAt, h.deps.now() + 5 * 86_400_000);
  const ip = { "cf-connecting-ip": "203.0.113.5" };
  const ok = await v1(h, k.key, "GET", "/me", { headers: ip });
  assert.equal(ok.status, 200); assert.deepEqual((await h.j(ok)).auth.domainIds, [domId]);
  assert.equal((await agent.keyById(k.id)).lastUsedAt, h.deps.now(), "touchKey wrote one column");
  await h.req("DELETE", `/keys/${k.id}`, { token: me.session });
  assert.equal((await v1(h, k.key, "GET", "/me", { headers: ip })).status, 401);
  // a late touch can never un-revoke: touchKey writes last_used_at and nothing else
  await agent.touchKey(k.id, h.deps.now() + 99_999_999, 0);
  assert.ok((await agent.keyById(k.id)).revokedAt);
});
