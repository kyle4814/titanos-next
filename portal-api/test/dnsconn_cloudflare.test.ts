// Lane dns: Cloudflare DNS auto-fix behind owner consent. NO network: every Cloudflare call goes to an in-process fake, and the fake
// refuses any host other than api.cloudflare.com. ALL DATA IS SYNTHETIC (tokens, zone ids, record ids, domains).
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { newSealKey } from "../src/enterprise/seal.ts";
import { MemoryOwnerStore } from "../src/owner/engine.ts";
import { fakeDoh } from "../../lib/guestscan/fixtures.ts";
import { CloudflareClient, CloudflareZone, formatTxtContent, parseTxtContent, diffSet } from "../src/dnsconn/cloudflare.ts";
import { guardedWriter, ConsentRefused, ruleMatches, allowedFor } from "../src/dnsconn/consent.ts";

const TOKEN = "cf_test_token_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
const ZID = "a".repeat(32);
const DOMAIN = "acme.com.au";
interface Rec { id: string; type: string; name: string; content: string; priority?: number }

// In-process Cloudflare API. Stores records, enforces the bearer token, records every call.
class FakeCf {
  recs: Rec[] = []; calls: { method: string; url: string }[] = []; n = 0; failNextWrite = false; zoneName = DOMAIN; tokenOk = true; writes = 0;
  seed(type: string, name: string, content: string, priority?: number) { this.recs.push({ id: (++this.n).toString(16).padStart(32, "0"), type, name, content, priority }); }
  fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = new URL(String(input)); const method = init?.method ?? "GET";
    assert.equal(url.host, "api.cloudflare.com", "only Cloudflare is ever called");
    this.calls.push({ method, url: url.pathname + url.search });
    const ok = (result: unknown) => new Response(JSON.stringify({ success: true, result }), { status: 200 });
    const auth = (init?.headers as Record<string, string>)?.authorization;
    if (auth !== `Bearer ${TOKEN}` || !this.tokenOk) return new Response(JSON.stringify({ success: false, errors: [{ code: 9109 }] }), { status: 403 });
    const p = url.pathname.replace("/client/v4", "");
    if (p === "/user/tokens/verify") return ok({ status: "active" });
    if (p === "/zones") return ok(url.searchParams.get("name") === this.zoneName ? [{ id: ZID, name: this.zoneName }] : []);
    const m = /^\/zones\/([a-f0-9]{32})\/dns_records(?:\/([a-f0-9]{32}))?$/.exec(p);
    assert.ok(m, "unexpected path " + p);
    if (method === "GET") { const t = url.searchParams.get("type"), nm = url.searchParams.get("name"); return ok(this.recs.filter((r) => r.type === t && r.name === nm)); }
    this.writes++;
    if (this.failNextWrite) { this.failNextWrite = false; return new Response(JSON.stringify({ success: false, errors: [{ code: 1004 }] }), { status: 400 }); }
    const b = init?.body ? JSON.parse(String(init.body)) : {};
    assert.ok(["TXT", "MX"].includes(b.type ?? this.recs.find((r) => r.id === m[2])?.type), "only TXT and MX are ever written");
    if (method === "POST") { this.seed(b.type, b.name, b.content, b.priority); return ok({}); }
    if (method === "PUT") { const r = this.recs.find((x) => x.id === m[2])!; Object.assign(r, { content: b.content, priority: b.priority }); return ok({}); }
    if (method === "DELETE") { this.recs = this.recs.filter((x) => x.id !== m[2]); return ok({}); }
    throw new Error("bad method");
  };
  txt(name: string) { return this.recs.filter((r) => r.type === "TXT" && r.name === name).map((r) => parseTxtContent(r.content)); }
  /** What a public resolver would show, built from the zone. */
  world(broken = false) {
    const txt: Record<string, string[]> = {}; for (const r of this.recs) if (r.type === "TXT") (txt[r.name] ??= []).push(parseTxtContent(r.content));
    if (broken) delete txt[DOMAIN];   // the world "breaks": the apex SPF and the MX vanish from what resolvers show
    return { txt, mx: broken ? undefined : this.recs.filter((r) => r.type === "MX").map((r) => `${r.priority} ${r.content}.`) };
  }
}

async function rig(opts: { seal?: boolean } = {}) {
  const h = make(); const cf = new FakeCf(); const db = new FakeD1();
  const state = { broken: false };
  h.deps.dnsconn = { db, seal: opts.seal === false ? undefined : { current: "k1", keys: { k1: newSealKey() } }, fetch: cf.fetch as typeof fetch };
  h.deps.owner = { store: new MemoryOwnerStore(), doh: () => (n, t) => fakeDoh(cf.world(state.broken)).fetch(n, t), zones: { zoneFor: () => undefined } };
  const { session } = await h.login("owner@acme.com.au");
  const { d } = await h.verifiedDomain(session, DOMAIN);
  const call = async (method: string, path: string, body?: unknown, tok = session) => { const r = await h.req(method, path, { token: tok, body }); return { status: r.status, j: await r.json() as any }; };
  const connect = async () => (await call("POST", "/dns/connections", { provider: "cloudflare", token: TOKEN })).j;
  const consent = async (connId: string, mx = false) => {
    const c = (await call("GET", `/domains/${d.id}/dns/consent${mx ? "?mx=1" : ""}`)).j;
    return call("PUT", `/domains/${d.id}/dns/consent`, { connection_id: connId, mx, consent_sha256: c.text_sha256 });
  };
  return { h, cf, db, session, d, call, connect, consent, state };
}
const seedMail = (cf: FakeCf) => {   // an SPF with a soft ending, no DMARC, one unrelated apex TXT that must survive every edit
  cf.seed("TXT", DOMAIN, "v=spf1 include:_spf.google.com ~all"); cf.seed("TXT", DOMAIN, "google-site-verification=keepme");
  cf.seed("MX", DOMAIN, "mx.acme.com.au", 10);
};

test("connect: verifies the token, seals it, never echoes it", async () => {
  const r = await rig(); const c = await r.connect();
  assert.equal(c.status, "active"); assert.match(c.id, /^dnc_/);
  assert.ok(!JSON.stringify(c).includes(TOKEN));
  const row = await r.db.prepare("SELECT token_sealed FROM dns_connection WHERE id = ?").bind(c.id).first<{ token_sealed: string }>();
  assert.match(row!.token_sealed, /^tsl1\./); assert.ok(!row!.token_sealed.includes(TOKEN));
  const list = await r.call("GET", "/dns/connections"); assert.ok(!JSON.stringify(list.j).includes(TOKEN));
  assert.deepEqual(r.cf.calls.map((x) => x.url), ["/client/v4/user/tokens/verify"]);
});
test("connect refusals: bad provider, malformed token, rejected token, no seal keys, API key principal", async () => {
  const r = await rig();
  assert.equal((await r.call("POST", "/dns/connections", { provider: "route53", token: TOKEN })).status, 400);
  assert.equal((await r.call("POST", "/dns/connections", { provider: "cloudflare", token: "short" })).status, 400);
  r.cf.tokenOk = false; assert.equal((await r.call("POST", "/dns/connections", { provider: "cloudflare", token: TOKEN })).status, 422);
  r.cf.tokenOk = true;
  const k = await rig({ seal: false }); assert.equal((await k.call("POST", "/dns/connections", { provider: "cloudflare", token: TOKEN })).status, 503);
  assert.equal(k.cf.calls.length, 0, "no seal key means the token is never even sent anywhere");
  assert.equal((await r.call("POST", "/dns/connections", { provider: "cloudflare", token: TOKEN }, "tk_" + "0".repeat(48))).status, 401, "an API key never reaches the connector");
  assert.equal((await r.call("GET", "/dns/connections", undefined, "tk_" + "0".repeat(48))).status, 401);
});
test("connection limit is 5 per account", async () => {
  const r = await rig(); for (let i = 0; i < 5; i++) assert.equal((await r.call("POST", "/dns/connections", { provider: "cloudflare", token: TOKEN })).status, 201);
  assert.equal((await r.call("POST", "/dns/connections", { provider: "cloudflare", token: TOKEN })).j.error, "too_many_connections");
});
test("consent: needs the exact text hash, a reachable zone, an owned connection", async () => {
  const r = await rig(); const c = await r.connect();
  assert.equal((await r.call("PUT", `/domains/${r.d.id}/dns/consent`, { connection_id: c.id, consent_sha256: "0".repeat(64) })).j.error, "consent_text_mismatch");
  r.cf.zoneName = "other.com.au"; assert.equal((await r.consent(c.id)).j.error, "zone_not_found"); r.cf.zoneName = DOMAIN;
  assert.equal((await r.call("PUT", `/domains/${r.d.id}/dns/consent`, { connection_id: "dnc_nope", consent_sha256: "x" })).status, 404);
  const ok = await r.consent(c.id); assert.equal(ok.status, 200);
  assert.deepEqual(ok.j.allowed.map((x: any) => `${x.kind}:${x.name}`), [`txt:${DOMAIN}`, `txt:_dmarc.${DOMAIN}`, `txt:*._domainkey.${DOMAIN}`]);
  assert.equal(ok.j.expires_at - ok.j.granted_at, 90 * 86_400_000);
  const mx = await r.consent(c.id, true); assert.ok(mx.j.allowed.some((x: any) => x.kind === "mx"));
});
test("plan with no consent, expired consent and revoked consent is refused", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf);
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j.error, "consent_not_live");
  await r.consent(c.id);
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).status, 200);
  await r.db.prepare("UPDATE dns_consent SET expires_at = ?").bind(r.h.clock.t).run();   // expiry is judged at the request clock, not by a stored flag
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j.error, "consent_not_live");
  await r.db.prepare("UPDATE dns_consent SET expires_at = ?").bind(r.h.clock.t + 86_400_000).run();
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).status, 200);
  await r.call("DELETE", `/domains/${r.d.id}/dns/consent`);
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j.error, "consent_not_live");
});
test("plan is read only and gives the exact minimal diff; unsupported or guided checks write nothing", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf); await r.consent(c.id);
  const p = (await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j;
  assert.equal(p.dry_run, true); assert.equal(p.auto, true);
  assert.deepEqual(p.edits[0].after, ["google-site-verification=keepme", "v=spf1 include:_spf.google.com -all"]);
  assert.match(p.plan_hash, /^[a-f0-9]{64}$/);
  assert.equal(r.cf.writes, 0);
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "DKIM" })).j.error, "unsupported_check");
});
test("apply: dry run by default, needs hash and confirm, writes only the changed record, proves by re-scan", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf); await r.consent(c.id);
  const p = (await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j;
  const dry = (await r.call("POST", `/domains/${r.d.id}/dns/apply`, { check: "SPF", plan_hash: p.plan_hash })).j; assert.equal(dry.dry_run, true); assert.equal(r.cf.writes, 0);
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/apply`, { check: "SPF", plan_hash: p.plan_hash, dry_run: false })).j.error, "confirm_required");
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/apply`, { check: "SPF", plan_hash: "0".repeat(64), dry_run: false, confirm: true })).j.error, "plan_changed");
  assert.equal(r.cf.writes, 0);
  const a = await r.call("POST", `/domains/${r.d.id}/dns/apply`, { check: "SPF", plan_hash: p.plan_hash, dry_run: false, confirm: true });
  assert.equal(a.status, 200); assert.equal(a.j.result, "applied");
  assert.deepEqual(r.cf.txt(DOMAIN).sort(), ["google-site-verification=keepme", "v=spf1 include:_spf.google.com -all"]);
  assert.equal(r.cf.writes, 1, "one PUT, no delete and recreate of the unrelated record");
  assert.ok(!JSON.stringify(a.j).includes(TOKEN));
  const log = (await r.call("GET", `/domains/${r.d.id}/dns/changes`)).j.changes; assert.equal(log.length, 1); assert.equal(log[0].result, "applied");
});
test("apply DMARC creates the record; undo restores the exact previous state (record removed)", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf); await r.consent(c.id);
  const p = (await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "DMARC" })).j;
  const a = (await r.call("POST", `/domains/${r.d.id}/dns/apply`, { check: "DMARC", plan_hash: p.plan_hash, dry_run: false, confirm: true })).j;
  assert.equal(a.result, "applied"); assert.deepEqual(r.cf.txt(`_dmarc.${DOMAIN}`), [`v=DMARC1; p=none; rua=mailto:dmarc@${DOMAIN}; pct=100`]);
  const u = await r.call("POST", `/domains/${r.d.id}/dns/changes/${a.change_id}/undo`);
  assert.equal(u.status, 200); assert.deepEqual(r.cf.txt(`_dmarc.${DOMAIN}`), []);
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/changes/${a.change_id}/undo`)).j.error, "already_reverted_or_not_applied");
  assert.equal((await r.call("GET", `/domains/${r.d.id}/dns/changes`)).j.changes[0].result, "reverted");
});
test("undo restores an edited SPF exactly, and refuses when someone changed the zone since", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf); await r.consent(c.id);
  const p = (await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j;
  const a = (await r.call("POST", `/domains/${r.d.id}/dns/apply`, { check: "SPF", plan_hash: p.plan_hash, dry_run: false, confirm: true })).j;
  r.cf.recs.find((x) => x.content.startsWith("v=spf1"))!.content = "v=spf1 include:someone.else -all";
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/changes/${a.change_id}/undo`)).j.error, "zone_changed_since");
  r.cf.recs.find((x) => x.content.startsWith("v=spf1"))!.content = "v=spf1 include:_spf.google.com -all";
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/changes/${a.change_id}/undo`)).status, 200);
  assert.deepEqual(r.cf.txt(DOMAIN).sort(), ["google-site-verification=keepme", "v=spf1 include:_spf.google.com ~all"]);
});
test("rollback when the re-scan shows collateral damage; the zone is back exactly as it was", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf); await r.consent(c.id);
  const p = (await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j;
  const orig = JSON.stringify(r.cf.recs);
  const real = r.cf.fetch; r.cf.fetch = async (i, n) => { const res = await real(i, n); if (n?.method === "PUT") r.state.broken = true; return res; };   // the world "breaks" MX the moment we write
  r.h.deps.dnsconn!.fetch = r.cf.fetch as typeof fetch;
  const a = (await r.call("POST", `/domains/${r.d.id}/dns/apply`, { check: "SPF", plan_hash: p.plan_hash, dry_run: false, confirm: true })).j;
  assert.equal(a.result, "rolled_back"); assert.equal(a.ok, false);
  assert.equal(JSON.stringify(r.cf.recs.map((x) => ({ ...x, content: parseTxtContent(x.content) }))), JSON.stringify(JSON.parse(orig).map((x: Rec) => ({ ...x, content: parseTxtContent(x.content) }))));
  assert.equal((await r.call("GET", `/domains/${r.d.id}/dns/changes`)).j.changes[0].result, "rolled_back");
});
test("a failed write is reported, logged, and the zone is left as it was", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf); await r.consent(c.id);
  const p = (await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j; r.cf.failNextWrite = true;
  const a = await r.call("POST", `/domains/${r.d.id}/dns/apply`, { check: "SPF", plan_hash: p.plan_hash, dry_run: false, confirm: true });
  assert.equal(a.status, 502); assert.match(a.j.error, /^apply_failed/);
  assert.deepEqual(r.cf.txt(DOMAIN).sort(), ["google-site-verification=keepme", "v=spf1 include:_spf.google.com ~all"]);
  assert.equal((await r.call("GET", `/domains/${r.d.id}/dns/changes`)).j.changes[0].result, "failed");
});
test("cooldown: a second apply inside a minute is refused", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf); await r.consent(c.id);
  const go = async (check: string) => { const p = (await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check })).j; return r.call("POST", `/domains/${r.d.id}/dns/apply`, { check, plan_hash: p.plan_hash, dry_run: false, confirm: true }); };
  assert.equal((await go("SPF")).status, 200);
  assert.equal((await go("DMARC")).j.error, "apply_cooldown");
  r.h.clock.t += 61_000; assert.equal((await go("DMARC")).status, 200);
});
test("revoking consent blocks writes; deleting the connection erases the token and consents", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf); await r.consent(c.id);
  const del = (await r.call("DELETE", `/dns/connections/${c.id}`)).j; assert.equal(del.token_erased, true);
  const row = await r.db.prepare("SELECT token_sealed, status FROM dns_connection WHERE id = ?").bind(c.id).first<any>(); assert.equal(row.token_sealed, ""); assert.equal(row.status, "deleted");
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j.error, "consent_not_live");
  assert.equal((await r.call("GET", "/dns/connections")).j.connections.length, 0);
});
test("a token Cloudflare later rejects marks the connection invalid", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf); await r.consent(c.id); r.cf.tokenOk = false;
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j.error, "token_rejected");
  assert.equal((await r.call("GET", "/dns/connections")).j.connections[0].status, "invalid");
});
test("cross tenant: another account sees and touches nothing", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf); await r.consent(c.id);
  const { session: s2 } = await r.h.login("other@rival.com.au");
  assert.deepEqual((await r.call("GET", "/dns/connections", undefined, s2)).j.connections, []);
  assert.equal((await r.call("DELETE", `/dns/connections/${c.id}`, undefined, s2)).status, 404);
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" }, s2)).status, 404);
  assert.equal((await r.call("PUT", `/domains/${r.d.id}/dns/consent`, { connection_id: c.id, consent_sha256: "x" }, s2)).status, 404);
  assert.equal((await r.call("GET", `/domains/${r.d.id}/dns/changes`, undefined, s2)).status, 404);
  const a2 = await r.h.verifiedDomain(s2, "rival.com.au");
  assert.equal((await r.call("PUT", `/domains/${a2.d.id}/dns/consent`, { connection_id: c.id, consent_sha256: "x" }, s2)).j.error, "connection_not_found", "cannot use someone else's token on your own domain");
});
test("an unverified domain is refused", async () => {
  const r = await rig(); const d2 = (await r.call("POST", "/domains", { domain: "fresh.com.au" })).j;
  assert.equal((await r.call("GET", `/domains/${d2.id}/dns/consent`)).j.error, "domain_not_verified");
});
test("the stored token never appears in any response body, log row or error", async () => {
  const r = await rig(); const c = await r.connect(); seedMail(r.cf); await r.consent(c.id);
  const out: string[] = [];
  for (const [m, p, b] of [["GET", "/dns/connections"], ["GET", `/domains/${r.d.id}/dns/consent`], ["POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" }], ["GET", `/domains/${r.d.id}/dns/changes`]] as [string, string, unknown?][]) out.push(JSON.stringify((await r.call(m, p, b)).j));
  r.cf.tokenOk = false; out.push(JSON.stringify((await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j));
  for (const t of ["dns_connection", "dns_consent", "dns_change_log"]) out.push(JSON.stringify((await r.db.prepare(`SELECT * FROM ${t}`).all()).results.map((x: any) => ({ ...x, token_sealed: "" }))));
  for (const o of out) assert.ok(!o.includes(TOKEN));
});
test("the sealed token cannot be opened as another connection (AAD binds account, kind, id)", async () => {
  const r = await rig(); const c1 = await r.connect(); await r.connect();
  const row = await r.db.prepare("SELECT token_sealed FROM dns_connection WHERE id = ?").bind(c1.id).first<any>();
  await r.db.prepare("UPDATE dns_connection SET token_sealed = ? WHERE id != ?").bind(row.token_sealed, c1.id).run();
  seedMail(r.cf); const other = (await r.call("GET", "/dns/connections")).j.connections.find((x: any) => x.id !== c1.id);
  await r.consent(c1.id); await r.db.prepare("UPDATE dns_consent SET connection_id = ?").bind(other.id).run();
  assert.equal((await r.call("POST", `/domains/${r.d.id}/dns/plan`, { check: "SPF" })).j.error, "token_unreadable");
});

// ---- unit: the writer ----
test("guardedWriter refuses any name or kind outside the consent, DS always, and anything once expired or revoked", async () => {
  const cf = new FakeCf(); cf.seed("TXT", DOMAIN, "v=spf1 -all"); cf.seed("TXT", "www." + DOMAIN, "x");
  const zone = new CloudflareZone(new CloudflareClient(TOKEN, cf.fetch as typeof fetch), ZID);
  let t = 1000; const live = { allowed: allowedFor(DOMAIN, false), expiresAt: 5000 };
  const g = guardedWriter(zone, live, () => t);
  assert.deepEqual(await g.getTxt(DOMAIN), ["v=spf1 -all"]);
  await assert.rejects(g.getTxt("www." + DOMAIN), (e: any) => e instanceof ConsentRefused && e.code === "name_not_consented");
  await assert.rejects(g.setTxt("mail." + DOMAIN, ["x"]), /name_not_consented/);
  await assert.rejects(g.setTxt(`a.b._domainkey.${DOMAIN}`, ["x"]), /name_not_consented/, "the wildcard is one label only");
  await assert.rejects(g.setMx(DOMAIN, ["10 x.example"]), /name_not_consented/, "MX needs the owner to tick it");
  await assert.rejects(async () => g.setDs(DOMAIN, true), /ds_is_registrar_side/);
  await g.setTxt(`google._domainkey.${DOMAIN}`, ["v=DKIM1; p=abc"]);
  t = 6000; await assert.rejects(g.getTxt(DOMAIN), /consent_not_live/);
  t = 1000; (live as any).revokedAt = 999; await assert.rejects(g.setTxt(DOMAIN, ["v=spf1 -all"]), /consent_not_live/);
  assert.ok(ruleMatches({ name: DOMAIN, kind: "txt" }, DOMAIN.toUpperCase() + ".", "txt"));
});
test("CloudflareZone: long TXT is chunked and read back joined; the diff is minimal; MX round trips", async () => {
  const cf = new FakeCf(); const zone = new CloudflareZone(new CloudflareClient(TOKEN, cf.fetch as typeof fetch), ZID);
  const long = "v=DKIM1; k=rsa; p=" + "A".repeat(400);
  await zone.setTxt(`s1._domainkey.${DOMAIN}`, [long]);
  assert.match(cf.recs[0].content, /^"A?.{0,300}" "/s); assert.equal(parseTxtContent(cf.recs[0].content), long);
  assert.deepEqual(await zone.getTxt(`s1._domainkey.${DOMAIN}`), [long]);
  assert.equal(formatTxtContent("short"), "short");
  cf.seed("TXT", DOMAIN, "keep"); cf.seed("TXT", DOMAIN, "old"); cf.writes = 0;
  await zone.setTxt(DOMAIN, ["keep", "new"]); assert.equal(cf.writes, 1, "one update, the equal record untouched");
  await zone.setTxt(DOMAIN, ["keep"]); assert.equal(cf.writes, 2, "one delete");
  await zone.setMx(DOMAIN, ["10 a.mail.acme.com.au", "20 b.mail.acme.com.au"]);
  assert.deepEqual((await zone.getMx(DOMAIN)).sort(), ["10 a.mail.acme.com.au", "20 b.mail.acme.com.au"]);
  const df = diffSet([{ id: "1" }, { id: "2" }], (r) => r.id, ["2", "3"]);
  assert.deepEqual(df.updates.map((u) => [u.rec.id, u.value]), [["1", "3"]]); assert.deepEqual(df.creates, []); assert.deepEqual(df.deletes, []);
});
test("no dnsconn deps (no DB) answers 503 rather than guessing", async () => {
  const h = make(); const { session } = await h.login("o@acme.com.au");
  const r = await h.req("GET", "/dns/connections", { token: session }); assert.equal(r.status, 503);
});
