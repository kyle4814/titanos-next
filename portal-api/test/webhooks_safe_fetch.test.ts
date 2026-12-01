// SSRF guard for outbound webhooks: hostile URL table, blocked ranges, resolver vetting, redirects never followed, redaction, and a source scan
// proving nothing but safe_fetch.ts sends to a customer URL. SYNTHETIC: a scripted resolver and a scripted fetch, no network.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { parseWebhookUrl, parseIpv4Loose, blockedIp, vetHost, safePost, redactSnippet, SNIPPET_MAX } from "../src/webhooks/safe_fetch.ts";

const REFUSED: [string, string][] = [
  ["http://hooks.example.com/x", "https_required"], ["ftp://hooks.example.com/x", "https_required"], ["//hooks.example.com/x", "invalid_url"], ["hooks.example.com/x", "invalid_url"], ["", "invalid_url"],
  ["https://user@hooks.example.com/x", "url_userinfo"], ["https://user:pw@hooks.example.com/x", "url_userinfo"], ["https://hooks.example.com@127.0.0.1/x", "url_userinfo"], ["https://a.com:b@evil.com/", "url_userinfo"],
  ["https://hooks.example.com/x#frag", "url_fragment"], ["https://hooks.example.com:80/x", "port_not_allowed"], ["https://hooks.example.com:8080/x", "port_not_allowed"], ["https://hooks.example.com:22/x", "port_not_allowed"],
  ["https://127.0.0.1/x", "ip_literal"], ["https://127.1/x", "ip_literal"], ["https://2130706433/x", "ip_literal"], ["https://0x7f000001/x", "ip_literal"], ["https://0x7f.1/x", "ip_literal"], ["https://0177.0.0.1/x", "ip_literal"],
  ["https://017700000001/x", "ip_literal"], ["https://0/x", "ip_literal"], ["https://10.0.0.1/x", "ip_literal"], ["https://172.16.0.1/x", "ip_literal"], ["https://192.168.1.1/x", "ip_literal"], ["https://169.254.169.254/latest/meta-data", "ip_literal"],
  ["https://100.64.0.1/x", "ip_literal"], ["https://8.8.8.8/x", "ip_literal"], ["https://[::1]/x", "ip_literal"], ["https://[::]/x", "ip_literal"], ["https://[::ffff:127.0.0.1]/x", "ip_literal"], ["https://[::ffff:7f00:1]/x", "ip_literal"],
  ["https://[fe80::1]/x", "ip_literal"], ["https://[fd00::1]/x", "ip_literal"], ["https://[64:ff9b::7f00:1]/x", "ip_literal"], ["https://[2002:7f00:1::]/x", "ip_literal"], ["https://[2001:0:4136:e378:8000:63bf:3fff:fdd2]/x", "ip_literal"],
  ["https://[2606:4700:4700::1111]/x", "ip_literal"], ["https://127。0。0。1/x", "ip_literal"], ["https://127.0.0.1./x", "ip_literal"], ["https://1.1.1.1.1/x", "invalid_url"],
  ["https://localhost/x", "host_not_public"], ["https://LOCALHOST/x", "host_not_public"], ["https://localhost./x", "host_not_public"], ["https://app.localhost/x", "host_not_public"], ["https://printer.local/x", "host_not_public"],
  ["https://db.internal/x", "host_not_public"], ["https://metadata.google.internal/x", "host_not_public"], ["https://router.lan/x", "host_not_public"], ["https://nas.home.arpa/x", "host_not_public"], ["https://intranet/x", "host_not_public"],
  ["https://titanos.tech/x", "host_not_public"], ["https://portal-api.titanos.tech/x", "host_not_public"], ["https://evil.titanos.tech/x", "host_not_public"], ["https://singlelabel/x", "host_not_public"],
  ["https://exa mple.com/x", "invalid_url"], ["https://example.com\\@evil.com/x", "invalid_url"], ["https://example.com/\u0000", "invalid_url"], ["https://example.com/a\nb", "invalid_url"], ["https://-bad.example.com/x", "invalid_host"],
  ["https://exa_mple.com/x", "invalid_host"], ["https://a..example.com/x", "invalid_host"],
];
test(`hostile URL table: ${REFUSED.length} URLs are refused with a reason`, () => {
  assert.ok(REFUSED.length >= 60);
  for (const [u, reason] of REFUSED) { const r = parseWebhookUrl(u); assert.equal(r.ok, false, u); if (!r.ok) assert.equal(r.reason, reason, u); }
  assert.equal(parseWebhookUrl("https://" + "a".repeat(2050) + ".com/").ok, false);
  for (const v of [undefined, null, 5, {}, []]) assert.equal(parseWebhookUrl(v).ok, false);
});
test("good URLs pass: https, 443 and 8443, paths and queries, trailing dot stripped, punycode kept", () => {
  for (const u of ["https://hooks.example.com/titanos", "https://hooks.example.com:443/x", "https://hooks.example.com:8443/x?a=1", "https://hooks.example.com./x", "https://xn--bcher-kva.example/x", "https://a.b.c.d.example.co/x"]) assert.equal(parseWebhookUrl(u).ok, true, u);
  const r = parseWebhookUrl("https://Hooks.Example.com./x"); assert.ok(r.ok && r.host === "hooks.example.com");
});
test("loose IPv4 reads every spelling a browser would", () => {
  assert.equal(parseIpv4Loose("127.0.0.1"), 2130706433); assert.equal(parseIpv4Loose("127.1"), 2130706433); assert.equal(parseIpv4Loose("2130706433"), 2130706433);
  assert.equal(parseIpv4Loose("0x7f.1"), 2130706433); assert.equal(parseIpv4Loose("0177.0.0.1"), 2130706433); assert.equal(parseIpv4Loose("0"), 0);
  assert.equal(parseIpv4Loose("example.com"), null); assert.equal(parseIpv4Loose("1.2.3.4.5"), null); assert.equal(parseIpv4Loose("256.1.1.1"), null); assert.equal(parseIpv4Loose("1..1"), null);
});
test("blocked ranges: every listed IPv4 and IPv6 range is blocked at both ends, a public address is not", () => {
  const blocked = ["0.0.0.1", "0.255.255.255", "10.0.0.0", "10.255.255.255", "100.64.0.0", "100.127.255.255", "127.0.0.1", "127.255.255.255", "169.254.169.254", "172.16.0.0", "172.31.255.255", "192.0.0.1", "192.0.2.5", "192.168.0.0", "192.168.255.255",
    "198.18.0.1", "198.19.255.255", "198.51.100.7", "203.0.113.9", "224.0.0.1", "239.255.255.255", "240.0.0.1", "255.255.255.255", "::", "::1", "::ffff:10.0.0.1", "::ffff:169.254.169.254", "::7f00:1", "fc00::1", "fdff::1", "fe80::1", "febf::1", "ff02::1",
    "2001:db8::1", "64:ff9b::a00:1", "64:ff9b::7f00:1", "2002:a00:1::", "2002:c0a8:1::", "2001:0:1:2:3:4:5:6", "100::1", "not-an-ip", ""];
  for (const ip of blocked) assert.equal(blockedIp(ip), true, ip);
  for (const ip of ["93.184.216.34", "8.8.8.8", "1.1.1.1", "172.15.255.255", "172.32.0.0", "100.63.255.255", "100.128.0.0", "198.17.255.255", "198.20.0.0", "2606:4700:4700::1111", "2a00:1450:4001::200e", "::ffff:8.8.8.8", "2002:808:808::", "64:ff9b::808:808"]) assert.equal(blockedIp(ip), false, ip);
});
test("resolver vetting: any blocked answer refuses, an empty or failing lookup refuses, public answers pass", async () => {
  assert.deepEqual(await vetHost("a.example.com", async () => ["93.184.216.34", "2606:4700:4700::1111"]), { ok: true, addresses: ["93.184.216.34", "2606:4700:4700::1111"] });
  assert.deepEqual(await vetHost("a.example.com", async () => ["10.0.0.1"]), { ok: false, reason: "blocked_address" });
  assert.deepEqual(await vetHost("a.example.com", async () => ["93.184.216.34", "169.254.169.254"]), { ok: false, reason: "blocked_address" });
  assert.deepEqual(await vetHost("a.example.com", async () => ["93.184.216.34", "::1"]), { ok: false, reason: "blocked_address" });
  assert.deepEqual(await vetHost("a.example.com", async () => []), { ok: false, reason: "dns_failed" });
  assert.deepEqual(await vetHost("a.example.com", async () => { throw new Error("doh_503"); }), { ok: false, reason: "dns_failed" });
});
const send = (reply: () => Response | Promise<Response>, resolve: () => Promise<string[]> = async () => ["93.184.216.34"], url = "https://hooks.example.com/x") => {
  const calls: { url: string; init: RequestInit }[] = [];
  const fetchFn = (async (u: string, init: RequestInit) => { calls.push({ url: u, init }); return reply(); }) as unknown as typeof fetch;
  return { calls, run: () => safePost({ fetchFn, resolve }, url, { "webhook-id": "e1" }, "{}") };
};
test("a host that resolves to 10.0.0.1 is never contacted", async () => {
  const s = send(() => new Response("ok"), async () => ["10.0.0.1"]); const r = await s.run();
  assert.equal(r.ok, false); assert.equal(r.error, "blocked_address"); assert.equal(s.calls.length, 0);
});
test("a redirect (even to 169.254.169.254) is a failure and the Location is never fetched", async () => {
  for (const status of [301, 302, 307, 308]) {
    const s = send(() => new Response(null, { status, headers: { location: "http://169.254.169.254/latest/meta-data" } })); const r = await s.run();
    assert.equal(r.ok, false); assert.equal(r.error, "redirect_not_followed"); assert.equal(r.status, status); assert.equal(s.calls.length, 1); assert.equal(s.calls[0].init.redirect, "manual"); assert.equal(r.snippet, "");
  }
});
test("request shape: POST, fixed user agent, no credentials, 10 s timeout signal, https URL only", async () => {
  const s = send(() => new Response("fine")); const r = await s.run();
  assert.equal(r.ok, true); const init = s.calls[0].init as RequestInit & { headers: Record<string, string> };
  assert.equal(init.method, "POST"); assert.equal(init.headers["user-agent"], "TITANOS-Integrations/1"); assert.equal(init.credentials, "omit"); assert.ok(init.signal); assert.equal(s.calls[0].url, "https://hooks.example.com/x");
});
test("the answer is read at most 64 KiB and stored at most 512 bytes, with secrets redacted", async () => {
  const big = "x".repeat(200_000);
  const s = send(() => new Response(big, { status: 500 })); const r = await s.run();
  assert.equal(r.ok, false); assert.equal(r.status, 500); assert.ok(new TextEncoder().encode(r.snippet).length <= SNIPPET_MAX);
  const red = redactSnippet('error: bad key whsec_AAAAbbbbCCCC== and tk_0123456789abcdef and Bearer abc.def-ghi and tsl1.k1.aaa.bbb and sk_live_abc123 here');
  assert.doesNotMatch(red, /whsec_A|tk_0123|abc\.def|tsl1\.k1|sk_live_abc/); assert.match(red, /\[redacted\]/);
  assert.ok(new TextEncoder().encode(redactSnippet("é".repeat(1000))).length <= SNIPPET_MAX);
});
test("Retry-After is honoured up to one hour; timeouts and network errors are failures with a reason", async () => {
  assert.equal((await send(() => new Response("", { status: 429, headers: { "retry-after": "120" } })).run()).retryAfterSec, 120);
  assert.equal((await send(() => new Response("", { status: 503, headers: { "retry-after": "999999" } })).run()).retryAfterSec, 3600);
  assert.equal((await send(() => { throw Object.assign(new Error("x"), { name: "TimeoutError" }); }).run()).error, "timeout");
  assert.equal((await send(() => { throw new TypeError("down"); }).run()).error, "network_error");
});
test("source scan: nothing in src/webhooks except safe_fetch.ts calls fetch with a customer URL", () => {
  const dir = new URL("../src/webhooks/", import.meta.url);
  for (const f of readdirSync(dir)) {
    const src = readFileSync(new URL(f, dir), "utf8").replace(/\/\/.*$/gm, "");
    if (f === "safe_fetch.ts") { assert.equal((src.match(/\bfetchFn\(/g) ?? []).length, 2, "doh lookup and the one send"); continue; }
    if (f === "service.ts") { assert.equal((src.match(/\bfetch\(/g) ?? []).length, 1, "only the default-fetch wrapper"); assert.doesNotMatch(src, /fetchFn\(/); continue; }
    assert.doesNotMatch(src, /\bfetch\(|\bfetchFn\(/, f);
  }
});
