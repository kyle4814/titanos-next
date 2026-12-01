// Export and import over HTTP with the real handler, owner engine and memory stores. Synthetic domains only (.com.au, no network).
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { MemoryZone } from "../src/owner/dnsw.ts";
import { MemoryOwnerStore } from "../src/owner/engine.ts";
import { healthy } from "./owner_harness.ts";
import { parseCsv } from "../src/dataio/csv.ts";
import { COLUMNS } from "../src/dataio/export.ts";
import { MAX_IMPORT_ROWS, isPublicSuffix } from "../src/dataio/import.ts";

async function rig() {
  const h = make();
  const dom1 = "acme.com.au", dom2 = "bolt.com.au";
  const zone = new MemoryZone(healthy(dom1));
  zone.world.txt![dom1] = ["v=spf1 include:_spf.google.com ~all"];
  h.deps.owner = { store: new MemoryOwnerStore(), doh: () => zone.doh, zones: { zoneFor: (x) => (x === dom1 ? zone : undefined) } };
  const me = await h.login("owner@acme.com.au");
  const a = (await h.verifiedDomain(me.session, dom1)).d.id as string;
  const b = (await h.verifiedDomain(me.session, dom2)).d.id as string;
  const get = (p: string, token = me.session) => h.req("GET", p, { token });
  const rawPost = (p: string, raw: string, ct: string, token: string) => import("../src/index.ts").then(({ handle }) => handle(new Request("https://api.test" + p, { method: "POST", headers: { "content-type": ct, authorization: `Bearer ${token}` }, body: raw }), { TITANOS_SITE_ORIGIN: "https://titanos.tech" }, h.deps));
  return { h, me, a, b, dom1, dom2, get, rawPost, zone };
}
const csvOf = async (r: Response) => parseCsv(await r.text());

test("dataio: every route needs a session, and a wrong method is a 405", async () => {
  const { h, me } = await rig();
  assert.equal((await h.req("GET", "/v1/exports/findings")).status, 401);
  assert.equal((await h.req("POST", "/v1/imports/domains")).status, 401);
  assert.equal((await h.req("POST", "/v1/exports/findings", { token: me.session })).status, 405);
  assert.equal((await h.req("GET", "/v1/imports/domains", { token: me.session })).status, 405);
  assert.equal((await h.req("GET", "/v1/exports/nothing", { token: me.session })).status, 404);
  assert.equal((await h.req("GET", "/v1/exports/findings?format=xml", { token: me.session })).status, 400);
  assert.equal((await h.req("GET", "/v1/exports/findings?since=notadate", { token: me.session })).status, 400);
});
test("dataio export: each kind returns its documented header row, security headers and a download name", async () => {
  const { h, a, get } = await rig();
  await h.req("POST", `/app/domains/${a}/scan`, { token: (await h.login("owner@acme.com.au")).session });
  for (const kind of Object.keys(COLUMNS) as (keyof typeof COLUMNS)[]) {
    const r = await get(`/v1/exports/${kind}`);
    assert.equal(r.status, 200, kind);
    assert.match(r.headers.get("content-type")!, /^text\/csv/);
    assert.match(r.headers.get("content-disposition")!, new RegExp(`attachment; filename="titanos-${kind}-2026-11-06\\.csv"`));
    assert.equal(r.headers.get("x-content-type-options"), "nosniff");
    assert.equal(r.headers.get("cache-control"), "no-store");
    const t = await csvOf(r);
    assert.deepEqual(t[0], [...COLUMNS[kind]], kind);
    assert.ok(t.every((row) => row.length === COLUMNS[kind].length), `${kind} rectangular`);
  }
});
test("dataio export: findings carry proof state and no cell can open as a formula", async () => {
  const { me, h, a, get } = await rig();
  await h.req("POST", `/app/domains/${a}/scan`, { token: me.session });
  const t = await csvOf(await get("/v1/exports/findings"));
  const col = (n: string) => t[0].indexOf(n);
  const spf = t.find((r) => r[col("domain")] === "acme.com.au" && r[col("check")] === "SPF")!;
  assert.equal(spf[col("state")], "OPEN");
  for (const row of t) for (const cell of row) assert.ok(!/^[=+\-@\t\r]/.test(cell), cell);
  await h.req("POST", `/app/domains/${a}/fix`, { token: me.session, body: { check: "SPF" } });
  const t2 = await csvOf(await get("/v1/exports/findings"));
  const spf2 = t2.find((r) => r[col("domain")] === "acme.com.au" && r[col("check")] === "SPF")!;
  assert.equal(spf2[col("state")], "PROVEN_FIXED");
  assert.match(spf2[col("proof_scan_id")], /\S/, "proof id is exported with the proof");
  const fixes = await csvOf(await get("/v1/exports/fixes"));
  assert.ok(fixes.length > 1);
  const rep = await csvOf(await get("/v1/exports/report"));
  assert.ok(rep.slice(1).some((r) => r[rep[0].indexOf("check")] === "SPF" && r[rep[0].indexOf("state")] === "PROVEN_FIXED"));
});
test("dataio export: json, jsonl, since and domain_id behave", async () => {
  const { me, h, a, b, get } = await rig();
  await h.req("POST", `/app/domains/${a}/scan`, { token: me.session });
  const j = await h.j(await get("/v1/exports/findings?format=json"));
  assert.equal(j.kind, "findings"); assert.equal(j.count, j.rows.length); assert.equal(j.truncated, false);
  assert.deepEqual(j.columns, [...COLUMNS.findings]);
  assert.deepEqual(Object.keys(j.rows[0]), [...COLUMNS.findings]);
  const l = await get("/v1/exports/findings?format=jsonl");
  assert.match(l.headers.get("content-type")!, /ndjson/);
  const lines = (await l.text()).trim().split("\n"); assert.equal(lines.length, j.count); JSON.parse(lines[0]);
  const only = await h.j(await get(`/v1/exports/findings?format=json&domain_id=${a}`));
  assert.ok(only.rows.length > 0 && only.rows.every((r: any) => r.domain_id === a));
  assert.equal((await h.j(await get(`/v1/exports/events?format=json&domain_id=${b}`))).rows.every((r: any) => r.domain_id === b), true);
  const future = await h.j(await get("/v1/exports/events?format=json&since=2099-01-01"));
  assert.equal(future.count, 0);
  const all = await h.j(await get("/v1/exports/events?format=json&since=2000-01-01"));
  assert.ok(all.count > 0);
});
test("dataio export: BOM is opt in", async () => {
  const { get } = await rig();
  const head = async (p: string) => [...new Uint8Array(await (await get(p)).arrayBuffer()).slice(0, 3)];
  assert.notDeepEqual(await head("/v1/exports/domains"), [0xef, 0xbb, 0xbf]);
  assert.deepEqual(await head("/v1/exports/domains?bom=1"), [0xef, 0xbb, 0xbf]);
});
test("dataio export: another account's data never appears, and its domain id is a 404", async () => {
  const { h, a, get } = await rig();
  const other = await h.login("rival@other.com.au");
  const od = (await h.verifiedDomain(other.session, "rival.com.au")).d.id as string;
  const mine = await csvOf(await get("/v1/exports/domains"));
  assert.ok(!JSON.stringify(mine).includes("rival.com.au"));
  assert.equal((await get(`/v1/exports/findings?domain_id=${od}`)).status, 404);
  const theirs = await csvOf(await get("/v1/exports/domains", other.session));
  assert.ok(!JSON.stringify(theirs).includes("acme.com.au"));
  assert.ok(JSON.stringify(theirs).includes(od));
  assert.ok(!JSON.stringify(theirs).includes(a));
});
test("dataio export: an unverified domain is listed in domains with verified=false and has no findings", async () => {
  const { h, me, get } = await rig();
  await h.req("POST", "/domains", { token: me.session, body: { domain: "pending.com.au" } });
  const t = await csvOf(await get("/v1/exports/domains"));
  const row = t.find((r) => r[1] === "pending.com.au")!;
  assert.equal(row[t[0].indexOf("verified")], "false");
  assert.ok(!JSON.stringify(await csvOf(await get("/v1/exports/findings"))).includes("pending.com.au"));
});

test("dataio import: dry run is the default and writes nothing", async () => {
  const { h, me, rawPost } = await rig();
  const before = (await h.j(await h.req("GET", "/domains", { token: me.session }))).domains.length;
  const r = await rawPost("/v1/imports/domains", "domain,label,client,tags\nnew1.com.au,Main,Client A,a;b\nnew2.com.au,,,\n", "text/csv", me.session);
  assert.equal(r.status, 200);
  const j = await h.j(r);
  assert.equal(j.dryRun, true); assert.equal(j.accepted, 2); assert.equal(j.rejected, 0); assert.equal(j.created, undefined);
  assert.deepEqual(j.accept[0].tags, ["a", "b"]);
  assert.equal((await h.j(await h.req("GET", "/domains", { token: me.session }))).domains.length, before);
});
test("dataio import: dry_run=false creates unverified domains with a TXT record, never verified", async () => {
  const { h, me, rawPost } = await rig();
  const r = await rawPost("/v1/imports/domains?dry_run=false", "domain\nnew1.com.au\nNEW2.COM.AU\nhttps://new3.com.au/path\n", "text/csv", me.session);
  assert.equal(r.status, 201);
  const j = await h.j(r);
  assert.equal(j.created.length, 3);
  assert.ok(j.created.every((c: any) => c.verifyRecord.type === "TXT" && c.verifyRecord.name.startsWith("_titanos-verify.") && c.verifyRecord.value.startsWith("titanos-verify=")));
  const list = (await h.j(await h.req("GET", "/domains", { token: me.session }))).domains;
  for (const n of ["new1.com.au", "new2.com.au", "new3.com.au"]) assert.equal(list.find((x: any) => x.domain === n).verified, false, n);
  // a scan of an unverified domain is still refused
  assert.equal((await h.req("POST", `/app/domains/${j.created[0].id}/scan`, { token: me.session })).status, 403);
  // importing the same file again creates nothing
  const again = await h.j(await rawPost("/v1/imports/domains?dry_run=false", "domain\nnew1.com.au\n", "text/csv", me.session));
  assert.equal(again.created.length, 0); assert.equal(again.existing, 1);
});
test("dataio import: a file cannot forge state (extra columns are ignored, verified stays false)", async () => {
  const { h, me, rawPost } = await rig();
  const j = await h.j(await rawPost("/v1/imports/domains?dry_run=false", "domain,verified,level,state,findings\nforge.com.au,true,10,PROVEN_FIXED,x\n", "text/csv", me.session));
  assert.equal(j.created.length, 1);
  const d = (await h.j(await h.req("GET", "/domains", { token: me.session }))).domains.find((x: any) => x.domain === "forge.com.au");
  assert.equal(d.verified, false);
  assert.ok(!JSON.stringify(await csvOf(await (await import("../src/index.ts")).handle(new Request("https://api.test/v1/exports/findings", { headers: { authorization: `Bearer ${me.session}` } }), { TITANOS_SITE_ORIGIN: "x" }, h.deps))).includes("forge.com.au"));
});
test("dataio import: row level errors name the row and the reason", async () => {
  const { h, me, dom1, rawPost } = await rig();
  const other = await h.login("rival@other.com.au");
  await h.verifiedDomain(other.session, "taken.com.au");
  const csv = ["domain,label", "good.com.au,ok", "not a domain,x", "com.au,x", "localhost,x", "1.2.3.4,x", "good.com.au,dup", `${dom1},mine`, "taken.com.au,x", `big.com.au,${"x".repeat(101)}`, ",x"].join("\r\n");
  const j = await h.j(await rawPost("/v1/imports/domains", csv, "text/csv", me.session));
  const code = (row: number) => j.errors.find((e: any) => e.row === row)?.code;
  assert.equal(j.accepted, 1); assert.equal(j.existing, 1);
  assert.equal(code(2), "invalid_domain"); assert.equal(code(3), "public_suffix"); assert.equal(code(4), "invalid_domain");
  assert.equal(code(5), "invalid_domain"); assert.equal(code(6), "duplicate_in_file"); assert.equal(code(8), "unavailable");
  assert.equal(code(9), "invalid_label"); assert.equal(code(10), "invalid_domain");
  assert.equal(j.rejected, j.errors.length);
  assert.ok(isPublicSuffix("com.au") && isPublicSuffix("au") && !isPublicSuffix("acme.com.au"));
});
test("dataio import: JSON bodies, CSV inside JSON, and the size and row caps", async () => {
  const { h, me, rawPost } = await rig();
  const a = await h.j(await rawPost("/v1/imports/domains", JSON.stringify({ rows: [{ domain: "j1.com.au", tags: ["x", "y"] }, { domain: 5 }] }), "application/json", me.session));
  assert.equal(a.accepted, 1); assert.equal(a.errors[0].code, "invalid_domain");
  const b = await h.j(await rawPost("/v1/imports/domains", JSON.stringify(["j2.com.au", "j3.com.au"]), "application/json", me.session));
  assert.equal(b.accepted, 2);
  const c = await h.j(await rawPost("/v1/imports/domains", JSON.stringify({ csv: "domain\nj4.com.au\n" }), "application/json", me.session));
  assert.equal(c.accepted, 1);
  const many = "domain\n" + Array.from({ length: MAX_IMPORT_ROWS + 1 }, (_, i) => `m${i}.com.au`).join("\n");
  assert.equal((await rawPost("/v1/imports/domains", many, "text/csv", me.session)).status, 413);
  const exact = "domain\n" + Array.from({ length: MAX_IMPORT_ROWS }, (_, i) => `m${i}.com.au`).join("\n");
  assert.equal((await h.j(await rawPost("/v1/imports/domains", exact, "text/csv", me.session))).accepted, MAX_IMPORT_ROWS);
  assert.equal((await rawPost("/v1/imports/domains", "domain\n" + "a".repeat(1_000_001), "text/csv", me.session)).status, 413);
  assert.equal((await rawPost("/v1/imports/domains", "", "text/csv", me.session)).status, 400);
  assert.equal((await rawPost("/v1/imports/domains", "name\nx.com.au\n", "text/csv", me.session)).status, 400);
  assert.equal((await rawPost("/v1/imports/domains", 'domain\n"unterminated', "text/csv", me.session)).status, 400);
  assert.equal((await rawPost("/v1/imports/domains", "{bad", "application/json", me.session)).status, 400);
  assert.equal((await rawPost("/v1/imports/domains?dry_run=maybe", "domain\nx.com.au", "text/csv", me.session)).status, 400);
});
test("dataio import: formula-looking labels are echoed without the guard and control characters are stripped", async () => {
  const { h, me, rawPost } = await rig();
  const j = await h.j(await rawPost("/v1/imports/domains", "domain,label\nf.com.au,'=1+1\ng.com.au,a\u0000b\u0007c\n", "text/csv", me.session));
  assert.equal(j.accept[0].label, "=1+1");
  assert.equal(j.accept[1].label, "abc");
});
test("dataio round trip: export domains, import the file as a dry run, nothing is new; then export again and get the same list", async () => {
  const { h, me, get, rawPost } = await rig();
  await h.req("POST", "/domains", { token: me.session, body: { domain: "pending.com.au" } });
  const first = await (await get("/v1/exports/domains")).text();
  const imp = await h.j(await rawPost("/v1/imports/domains?dry_run=false", first, "text/csv", me.session));
  assert.equal(imp.accepted, 0); assert.equal(imp.rejected, 0); assert.equal(imp.existing, 3);
  assert.equal(await (await get("/v1/exports/domains")).text(), first);
  // a fresh account fed the exported domain list: the two other-account-verified names are refused, the unverified one is accepted
  const fresh = await h.login("msp@partner.com.au");
  const j = await h.j(await rawPost("/v1/imports/domains", first, "text/csv", fresh.session));
  assert.equal(j.accepted, 1); assert.equal(j.accept[0].domain, "pending.com.au");
  assert.equal(j.errors.filter((e: any) => e.code === "unavailable").length, 2);
});
