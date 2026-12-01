import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { checkBaseUrl, isBlockedIp, makeCall, redact } from "../src/psa/guard.ts";

const BAD = [
  "http://acme.halopsa.com", "ftp://acme.halopsa.com", "https://localhost", "https://foo.localhost", "https://printer.local", "https://db.internal", "https://nas.lan", "https://x.home.arpa",
  "https://app.titanos.tech", "https://titanos.tech", "https://metadata.google.internal", "https://intranet", "https://127.0.0.1", "https://2130706433", "https://0x7f.1", "https://0177.0.0.1", "https://127.1",
  "https://10.0.0.1", "https://169.254.169.254", "https://192.168.1.1", "https://172.16.0.1", "https://100.64.0.1", "https://[::1]", "https://[::ffff:127.0.0.1]", "https://[2001:db8::1]", "https://[fe80::1]", "https://[fd00::1]",
  "https://user:pw@acme.halopsa.com", "https://acme.halopsa.com@evil.example", "https://acme.halopsa.com:8080", "https://acme.halopsa.com:22", "https://acme.halopsa.com#frag", "https://acme.halopsa.com/?q=1",
  "https://acme.halopsa.com\\@evil.example", "https://acme.halopsa.com\u0000", " https://acme.halopsa.com", "https://a b.example", "", "not a url", "https://" + "a".repeat(2100) + ".example",
  "https://0.0.0.0", "https://1.1.1.1", "https://08.8.8.8", "https://3232235777", "https://localhost.", "https://LOCALHOST", "https://metadata.google.internal.", "https://x.y.titanos.tech.",
];
test("hostile and malformed base URLs are all refused", () => { for (const u of BAD) assert.equal(checkBaseUrl(u).ok, false, u); });
test("ordinary vendor hosts pass, port 8443 allowed, trailing slash trimmed, unicode punycoded", () => {
  for (const u of ["https://na.myconnectwise.net", "https://webservices5.autotask.net/ATServicesRest/V1.0", "https://acme.halopsa.com/", "https://psa.msp.example:8443", "https://bücher.example"]) assert.equal(checkBaseUrl(u).ok, true, u);
  const r = checkBaseUrl("https://acme.halopsa.com/"); assert.ok(r.ok && r.url.hostname === "acme.halopsa.com");
  const p = checkBaseUrl("https://bücher.example"); assert.ok(p.ok && p.url.hostname === "xn--bcher-kva.example");
});
test("blocked IP ranges, every family", () => {
  for (const a of ["0.0.0.1", "10.1.2.3", "100.64.0.1", "127.0.0.1", "169.254.169.254", "172.16.0.1", "172.31.255.255", "192.0.2.5", "192.168.0.1", "198.18.0.1", "198.51.100.1", "203.0.113.9", "224.0.0.1", "255.255.255.255", "::", "::1", "fc00::1", "fd12::1", "fe80::1", "ff02::1", "2001:db8::1", "::ffff:10.0.0.1", "64:ff9b::7f00:1", "2002::1", "garbage"]) assert.equal(isBlockedIp(a), true, a);
  for (const a of ["::7f00:1", "::a00:1", "::ffff:7f00:1"]) assert.equal(isBlockedIp(a), true, a);   // rev-sec: IPv4-compatible and hex-mapped loopback
  for (const a of ["8.8.8.8", "1.1.1.1", "203.0.114.1", "172.32.0.1", "2606:4700:4700::1111"]) assert.equal(isBlockedIp(a), false, a);
});
test("a host whose DNS answers a private address, or fails, is refused before any request", async () => {
  let hit = 0; const f: typeof fetch = async () => { hit++; return new Response("{}"); };
  const priv = makeCall(f, async () => ["93.184.216.34", "10.0.0.1"]);
  assert.equal((await priv({ method: "GET", url: "https://psa.msp.example/x", headers: {} })).networkError, "host_not_allowed");
  assert.equal((await makeCall(f, async () => null)({ method: "GET", url: "https://psa.msp.example/x", headers: {} })).networkError, "host_unresolvable");
  assert.equal((await makeCall(f, async () => [])({ method: "GET", url: "https://psa.msp.example/x", headers: {} })).networkError, "host_unresolvable");
  assert.equal((await makeCall(f, async () => ["93.184.216.34"])({ method: "GET", url: "https://127.0.0.1/x", headers: {} })).networkError, "ip_literal_not_allowed");
  assert.equal(hit, 0);
  assert.equal((await makeCall(f, async () => ["93.184.216.34"])({ method: "GET", url: "https://psa.msp.example/x", headers: {} })).ok, true);
});
test("redirects are never followed, the user agent is fixed, the snippet is redacted and capped", async () => {
  let init: RequestInit | undefined;
  const f: typeof fetch = async (_u, i) => { init = i; return new Response('{"error":"bad","client_secret":"TOPSECRET123","x":"' + "y".repeat(2000) + '"}', { status: 400 }); };
  const r = await makeCall(f)({ method: "POST", url: "https://psa.msp.example/x", headers: { "user-agent": "spoof" }, body: "{}" });
  assert.equal(init?.redirect, "manual"); assert.equal((init?.headers as Record<string, string>)["user-agent"], "TITANOS-Integrations/1");
  assert.ok(r.snippet.length <= 512); assert.ok(!r.snippet.includes("TOPSECRET123"));
  assert.ok(!redact("authorization: Bearer abc123").includes("abc123"));
});
test("source scan: only the guard may touch the network, and nothing logs", () => {
  const dir = new URL("../src/psa/", import.meta.url);
  for (const f of readdirSync(dir)) {
    const s = readFileSync(new URL(f, dir), "utf8");
    assert.ok(!/console\./.test(s), `${f} logs`);
    const fetches = s.match(/(?<![A-Za-z_.])fetch\s*\(/g) ?? [];
    if (f === "guard.ts") continue;
    if (f === "routes.ts") { assert.ok(!fetches.length, "routes.ts must pass fetch as a reference only"); continue; }
    assert.equal(fetches.length, 0, `${f} calls fetch directly`);
  }
  assert.match(readFileSync(new URL("../src/index.ts", import.meta.url), "utf8"), /if \(seg\[0\] === "psa"\) return psaRoute\(req, path, d, env, a\);/);
});

test("rev-sec: a PSA host that streams without end is cut off at the read cap", async () => {
  let pulled = 0, cancelled = false;
  const body = new ReadableStream<Uint8Array>({ pull(c) { pulled++; c.enqueue(new Uint8Array(16 * 1024).fill(120)); if (pulled > 10_000) c.close(); }, cancel() { cancelled = true; } });
  const f: typeof fetch = async () => new Response(body, { status: 200 });
  const r = await makeCall(f)({ method: "GET", url: "https://psa.msp.example/x", headers: {} });
  assert.equal(r.status, 200); assert.ok(cancelled, "stream cancelled"); assert.ok(pulled <= 8, `read ${pulled} chunks`);
});
