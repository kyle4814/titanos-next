import { test } from "node:test";
import assert from "node:assert/strict";
import { make, T0 } from "./harness.ts";
import { MemoryZone } from "../src/owner/dnsw.ts";
import { MemoryOwnerStore } from "../src/owner/engine.ts";
import { healthy } from "./owner_harness.ts";
import { ALL_TOOLS } from "../src/mcp/registry.ts";
import { V1_TOOLS } from "../src/mcp/tools_v1.ts";
import { MCP_SCOPES } from "../src/mcp/scopes.ts";
import { SCOPES } from "../src/agent/tools.ts";
import { verifyReceipt } from "../src/agent/receipt.ts";
import { RECEIPT_SECRET } from "./harness.ts";

const DOMAIN = "acme.com.au";
async function rig(withOwner = true) {
  const h = make();
  const zone = new MemoryZone(healthy(DOMAIN));
  zone.world.txt![DOMAIN] = ["v=spf1 include:_spf.google.com ~all"];
  if (withOwner) h.deps.owner = { store: new MemoryOwnerStore(), doh: () => zone.doh, zones: { zoneFor: (x) => (x === DOMAIN ? zone : undefined) } };
  const me = await h.login("owner@acme.com.au");
  const { d } = await h.verifiedDomain(me.session, DOMAIN);
  return { h, zone, me, id: d.id as string };
}
type H = ReturnType<typeof make>;
async function keyFor(h: H, session: string, scopes: string[]) {
  const r = await h.req("POST", "/keys", { token: session, body: { scopes } });
  assert.equal(r.status, 201); return (await h.j(r)).key as string;
}
let n = 0;
const rpc = (h: H, key: string, method: string, params?: unknown, headers: Record<string, string> = {}) =>
  h.req("POST", "/mcp", { token: key, body: { jsonrpc: "2.0", id: ++n, method, params }, headers });
const call = async (h: H, key: string, name: string, args: unknown = {}, headers: Record<string, string> = {}) => (await h.j(await rpc(h, key, "tools/call", { name, arguments: args }, headers))).result;
const ALL = [...MCP_SCOPES];

test("registry: names are unique, titanos_ prefixed for v1, every scope is one a key can be given, descriptions have no em or en dashes", () => {
  const names = ALL_TOOLS.map((t) => t.name);
  assert.equal(new Set(names).size, names.length);
  for (const t of V1_TOOLS) {
    assert.match(t.name, /^titanos_[a-z]+(_[a-z]+)+$/);
    assert.ok((MCP_SCOPES as readonly string[]).includes(t.scope), t.name);
    assert.equal(t.credits, 0, "v1 tools are not credit metered"); assert.equal(t.modelBacked, false);
    assert.ok(t.annotations, `${t.name} declares annotations`);
    assert.doesNotMatch(JSON.stringify([t.title, t.description, t.input]), /[–—]/);
  }
  assert.deepEqual(V1_TOOLS.map((t) => t.name), ["titanos_list_domains", "titanos_list_findings", "titanos_run_scan", "titanos_get_report"]);
  assert.equal(SCOPES.length + MCP_SCOPES.length, 10, "all scopes fit the 10-scope key limit");
});
test("annotations: only titanos_run_scan writes; none is destructive; the scan reaches outside (public DNS), reads do not", () => {
  const a = Object.fromEntries(V1_TOOLS.map((t) => [t.name, t.annotations!]));
  for (const [name, x] of Object.entries(a)) {
    assert.equal(x.destructiveHint, false, name);
    assert.equal(x.readOnlyHint, name !== "titanos_run_scan", name);
  }
  assert.equal(a.titanos_run_scan.openWorldHint, true); assert.equal(a.titanos_list_domains.openWorldHint, false);
});
test("keys: the four new scopes can be minted; an invented scope is still 400", async () => {
  const { h, me } = await rig();
  assert.equal((await h.req("POST", "/keys", { token: me.session, body: { scopes: ALL } })).status, 201);
  for (const bad of [["scans:write"], ["findings:read", "admin"], ["DOMAINS:READ"]]) assert.equal((await h.req("POST", "/keys", { token: me.session, body: { scopes: bad } })).status, 400);
});
test("tools/list: each key sees only the v1 tools its scopes allow, with annotations; a legacy-only key sees no v1 tool", async () => {
  const { h, me } = await rig();
  const names = async (key: string) => (await h.j(await rpc(h, key, "tools/list"))).result.tools.map((t: any) => t.name).sort();
  assert.deepEqual(await names(await keyFor(h, me.session, ALL)), ["titanos_get_report", "titanos_list_domains", "titanos_list_findings", "titanos_run_scan"]);
  assert.deepEqual(await names(await keyFor(h, me.session, ["domains:read"])), ["titanos_list_domains"]);
  assert.deepEqual(await names(await keyFor(h, me.session, [...SCOPES])), [...ALL_TOOLS.slice(0, 7).map((t) => t.name)].sort());
  const full = (await h.j(await rpc(h, await keyFor(h, me.session, ALL), "tools/list"))).result.tools;
  const scan = full.find((t: any) => t.name === "titanos_run_scan");
  assert.equal(scan.annotations.readOnlyHint, false); assert.deepEqual(scan.inputSchema.required, ["domain_id"]); assert.equal(scan.inputSchema.additionalProperties, false);
});
test("titanos_list_domains equals the app route, costs nothing, and its receipt verifies", async () => {
  const { h, me } = await rig(); const key = await keyFor(h, me.session, ALL);
  const rest = await h.j(await h.req("GET", "/app/domains", { token: me.session }));
  const out = await call(h, key, "titanos_list_domains");
  assert.equal(out.isError, false); assert.deepEqual(out.structuredContent.result, rest);
  const rc = out.structuredContent.receipt;
  assert.equal(rc.credits, 0); assert.equal(rc.mode, "free"); assert.equal(rc.tool, "titanos_list_domains");
  assert.equal(await verifyReceipt(RECEIPT_SECRET, rc), true);
  assert.equal(await h.store.creditBalance(me.account.id), 0);
});
test("titanos_list_findings equals the overview findings, filters by state, rejects a bad state", async () => {
  const { h, me, id } = await rig(); const key = await keyFor(h, me.session, ALL);
  await h.req("POST", `/app/domains/${id}/scan`, { token: me.session });
  const ov = await h.j(await h.req("GET", `/app/domains/${id}`, { token: me.session }));
  const out = (await call(h, key, "titanos_list_findings", { domain_id: id })).structuredContent.result;
  assert.deepEqual(out.findings.map((f: any) => [f.check, f.state, f.evidence, f.fix]), ov.findings.map((f: any) => [f.check, f.state, f.detail, f.fix]));
  assert.equal(out.domain, DOMAIN); assert.equal(out.lastScan.grade, ov.lastScan.grade);
  const open = (await call(h, key, "titanos_list_findings", { domain_id: id, state: "OPEN" })).structuredContent.result.findings;
  assert.ok(open.length >= 1 && open.every((f: any) => f.state === "OPEN") && open.some((f: any) => f.check === "SPF"));
  const bad = await h.j(await rpc(h, key, "tools/call", { name: "titanos_list_findings", arguments: { domain_id: id, state: "open" } }));
  assert.equal(bad.error.code, -32602); assert.equal(bad.error.message, "invalid_argument:state");
  const miss = await h.j(await rpc(h, key, "tools/call", { name: "titanos_list_findings", arguments: {} }));
  assert.equal(miss.error.message, "missing_argument:domain_id");
});
test("titanos_run_scan scans once, is rate limited per domain like the app, and is denied without scans:run", async () => {
  const { h, me, id } = await rig(); const key = await keyFor(h, me.session, ALL); const ro = await keyFor(h, me.session, ["domains:read", "findings:read", "reports:read"]);
  const denied = await call(h, ro, "titanos_run_scan", { domain_id: id });
  assert.equal(denied.isError, true); assert.equal(denied.structuredContent.error, "scope_denied"); assert.equal(denied.structuredContent.needs, "scans:run");
  assert.equal(h.store.receipts.size, 0, "no receipt for a denied call");
  assert.equal((await h.j(await h.req("GET", `/app/domains/${id}`, { token: me.session }))).lastScan, null, "a denied call scanned nothing");
  const ok = await call(h, key, "titanos_run_scan", { domain_id: id });
  assert.equal(ok.isError, false);
  const r = ok.structuredContent.result;
  assert.equal(r.domain, DOMAIN); assert.ok(r.lastScan.id); assert.ok(r.openFindings.some((f: any) => f.check === "SPF"));
  const again = await call(h, key, "titanos_run_scan", { domain_id: id });
  assert.equal(again.isError, true); assert.equal(again.structuredContent.error, "scan_too_soon"); assert.equal(again.structuredContent.charged, 0);
  h.clock.t += 61_000;
  assert.equal((await call(h, key, "titanos_run_scan", { domain_id: id })).isError, false);
});
test("titanos_run_scan with an Idempotency-Key replays the receipt and does not scan twice", async () => {
  const { h, me, id } = await rig(); const key = await keyFor(h, me.session, ALL);
  const hd = { "idempotency-key": "nightly-1" };
  const one = await call(h, key, "titanos_run_scan", { domain_id: id }, hd);
  const two = await call(h, key, "titanos_run_scan", { domain_id: id }, hd);
  assert.equal(one.isError, false); assert.equal(two.structuredContent.replayed, true); assert.equal(two.structuredContent.receipt.id, one.structuredContent.receipt.id);
  const ov = await h.j(await h.req("GET", `/app/domains/${id}`, { token: me.session }));
  assert.equal(ov.events.filter((e: any) => e.kind === "scan").length, 1, "one scan event only");
});
test("titanos_get_report equals the app report (json and markdown)", async () => {
  const { h, me, id } = await rig(); const key = await keyFor(h, me.session, ALL);
  await h.req("POST", `/app/domains/${id}/scan`, { token: me.session });
  const rest = await h.j(await h.req("GET", `/app/domains/${id}/report`, { token: me.session }));
  const js = (await call(h, key, "titanos_get_report", { domain_id: id })).structuredContent.result;
  assert.equal(js.format, "json"); assert.deepEqual(js.report, rest);
  const md = (await call(h, key, "titanos_get_report", { domain_id: id, format: "markdown" })).structuredContent.result;
  assert.equal(md.markdown, await (await h.req("GET", `/app/domains/${id}/report?format=md`, { token: me.session })).text());
  assert.doesNotMatch(md.markdown, /[–—]/);
});
test("tenant isolation: another account's key gets not_found on every domain tool and sees no domains; nothing is scanned", async () => {
  const { h, id, me } = await rig();
  const other = await h.login("intruder@evil.com.au"); const key = await keyFor(h, other.session, ALL);
  assert.deepEqual((await call(h, key, "titanos_list_domains")).structuredContent.result, { domains: [] });
  for (const name of ["titanos_list_findings", "titanos_run_scan", "titanos_get_report"]) {
    const r = await call(h, key, name, { domain_id: id });
    assert.equal(r.isError, true, name); assert.equal(r.structuredContent.error, "not_found", name);
  }
  assert.equal((await h.j(await h.req("GET", `/app/domains/${id}`, { token: me.session }))).lastScan, null);
});
test("an unverified domain has no owner seat through MCP either", async () => {
  const { h, me } = await rig();
  const d = await h.j(await h.req("POST", "/domains", { token: me.session, body: { domain: "unproven.com.au" } }));
  const key = await keyFor(h, me.session, ALL);
  assert.equal((await call(h, key, "titanos_run_scan", { domain_id: d.id })).structuredContent.error, "domain_not_verified");
  assert.equal((await call(h, key, "titanos_list_domains")).structuredContent.result.domains.length, 1, "only the verified domain is listed");
});
test("no owner seat configured: a stable error code, not a crash and not a charge", async () => {
  const { h, me } = await rig(false); const key = await keyFor(h, me.session, ALL);
  const r = await call(h, key, "titanos_list_domains");
  assert.equal(r.isError, true); assert.equal(r.structuredContent.error, "owner_seat_unavailable"); assert.equal(h.store.receipts.size, 0);
});
test("the door's per-key rate limit still applies to v1 tools", async () => {
  const { h, me } = await rig(); const key = await keyFor(h, me.session, ALL);
  for (let i = 0; i < 60; i++) assert.equal((await call(h, key, "titanos_list_domains")).isError, false);
  assert.equal((await call(h, key, "titanos_list_domains")).structuredContent.error, "rate_limited");
  h.clock.t += 61_000; assert.equal((await call(h, key, "titanos_list_domains")).isError, false);
  assert.ok(h.clock.t > T0);
});
test("a session token, a revoked key and no key cannot reach a v1 tool (401)", async () => {
  const { h, me } = await rig();
  assert.equal((await rpc(h, me.session, "tools/list")).status, 401);
  const key = await keyFor(h, me.session, ALL);
  const list = await h.j(await h.req("GET", "/keys", { token: me.session }));
  await h.req("DELETE", `/keys/${(list.keys ?? list)[0].id}`, { token: me.session });
  assert.equal((await rpc(h, key, "tools/list")).status, 401);
});
