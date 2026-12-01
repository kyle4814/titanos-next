// SIEM lane: CEF golden vectors with injection attempts, JSON lines round trip, destination URL guard table.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cefExt, cefHeader, cefSeverity, toCef, toEnvelope, toJsonLine } from "../src/siem/format.ts";
import { GuardError, isBlockedIp, parseDestinationUrl } from "../src/siem/urlguard.ts";
import type { Envelope, EventRow } from "../src/siem/types.ts";

const T = Date.UTC(2026, 11, 1, 3, 4, 5);
const row = (o: Partial<EventRow> & { data?: unknown } = {}): EventRow => ({ seq: 7, id: "evt_abc", account_id: "acc_1", tenant_id: null, domain_id: "dom_1", domain: "example.com.au", type: "finding.opened", api_version: "2026-12-01", occurred_at: T, data_json: JSON.stringify(o.data ?? { check: "dmarc", state: "FAIL", detail: "No DMARC record", proof_url: "https://titanos.tech/app/proof/1" }), ...o });

test("cef: golden vector for finding.opened", () => {
  assert.equal(toCef(toEnvelope(row())),
    "CEF:0|TITANOS|Monitor|1|finding.opened|Email security finding opened|8|rt=" + T + " dvchost=example.com.au cs1Label=check cs1=dmarc cs2Label=state cs2=FAIL cs3Label=account cs3=acc_1 cn1Label=seq cn1=7 externalId=evt_abc request=https://titanos.tech/app/proof/1 msg=No DMARC record");
});
test("cef: severities follow the architecture table", () => {
  assert.equal(cefSeverity("finding.opened", { state: "FAIL" }), 8);
  assert.equal(cefSeverity("finding.opened", { state: "WARN" }), 5);
  assert.equal(cefSeverity("finding.regressed", {}), 8);
  assert.equal(cefSeverity("finding.fixed", {}), 1);
  assert.equal(cefSeverity("scan.completed", {}), 1);
  assert.equal(cefSeverity("key.created", {}), 4);
  assert.equal(cefSeverity("dns.change.applied", {}), 6);
});
test("cef injection: pipes, equals, newlines, ESC, NUL and a fake extension cannot forge fields or lines", () => {
  const evil = "x|y\\z=1 cs1=forged\r\nCEF:0|EVIL|Fake|9|1|forged|10|\u001b[31m\u0000end";
  const line = toCef(toEnvelope(row({ domain: evil, data: { check: evil, state: evil, detail: evil, proof_url: evil } })));
  assert.ok(!/[\r\n\u0000\u001b]/.test(line), "one event stays one line with no control characters");
  assert.equal(line.split("\n").length, 1);
  assert.ok(line.startsWith("CEF:0|TITANOS|Monitor|1|finding.opened|Email security finding opened|8|rt="), "header fields are ours, not the attacker's");
  assert.ok(!/ cs1=forged/.test(line), "an injected key=value pair is escaped, so it is not a field");
  assert.ok(!/(?<!\\)=forged/.test(line));
  assert.equal(cefExt("a=b\\c\nd", 50), "a\\=b\\\\c\\nd");
  assert.equal(cefHeader("a|b\\c\nd", 50), "a\\|b\\\\c d");
});
test("cef: a 10 KB field is capped, header fields too", () => {
  const big = "A".repeat(10_240);
  const line = toCef(toEnvelope(row({ data: { check: big, state: "FAIL", detail: big, proof_url: big } })));
  assert.ok(line.length < 4000, `line length ${line.length}`);
  assert.ok(cefHeader(big, 64).length <= 64);
});
test("cef: a missing optional field is omitted, never printed as an empty value", () => {
  const line = toCef(toEnvelope(row({ domain: null, domain_id: null, type: "scan.completed", data: { cause: "monitor" } })));
  assert.ok(!/dvchost=/.test(line) && !/cs1=/.test(line) && !/request=/.test(line));
  assert.match(line, /msg=monitor$/);
});
test("jsonl: envelope round trip, one line per event, tenant and domain only when present", () => {
  const e = toEnvelope(row());
  const line = toJsonLine(e);
  assert.ok(!line.includes("\n"));
  const back = JSON.parse(line) as Envelope;
  assert.deepEqual(back, e);
  assert.equal(back.created, new Date(T).toISOString());
  assert.deepEqual(back.domain, { id: "dom_1", name: "example.com.au" });
  assert.ok(!("tenant_id" in back));
  const t = toEnvelope(row({ tenant_id: "ten_1", domain_id: null, domain: null }));
  assert.equal(t.tenant_id, "ten_1"); assert.ok(!("domain" in t));
  assert.deepEqual(toEnvelope(row({ data_json: "{not json" })).data, {}, "a corrupt row still ships");
});

test("urlguard: hostile URL table", () => {
  const bad = ["http://example.com", "https://localhost", "https://a.localhost", "https://x.local", "https://x.internal", "https://x.lan", "https://x.home.arpa", "https://api.titanos.tech", "https://titanos.tech",
    "https://metadata.google.internal", "https://intranet", "https://127.0.0.1", "https://2130706433", "https://0x7f.1", "https://0177.0.0.1", "https://127.1", "https://[::1]", "https://[::ffff:127.0.0.1]",
    "https://10.0.0.5", "https://169.254.169.254", "https://user:pw@example.com", "https://example.com#frag", "https://example.com:22", "https://example.com:8080", "ftp://example.com", "", "not a url", "https://exa mple.com",
    "https://example.com/" + "a".repeat(2100), "https://example.com./x?q=1"];
  for (const u of bad) assert.throws(() => parseDestinationUrl(u, { allowPath: false }), GuardError, u);
  for (const u of ["https://example.com", "https://example.com:8443", "https://example.com.", "https://hec.splunkcloud.com"]) assert.doesNotThrow(() => parseDestinationUrl(u), u);
  assert.throws(() => parseDestinationUrl("https://example.com/x"), /path_not_allowed/);
  assert.doesNotThrow(() => parseDestinationUrl("https://example.com/x", { allowPath: true }));
  assert.throws(() => parseDestinationUrl("https://evil.example.com", { hostSuffix: ".ingest.monitor.azure.com" }), /host_not_allowed/);
  assert.throws(() => parseDestinationUrl("https://ingest.monitor.azure.com.evil.com", { hostSuffix: ".ingest.monitor.azure.com" }));
});
test("urlguard: blocked address ranges after DNS", () => {
  for (const ip of ["0.1.2.3", "10.1.1.1", "100.64.0.1", "127.0.0.1", "169.254.169.254", "172.16.5.5", "172.31.255.255", "192.0.0.8", "192.0.2.1", "192.168.1.1", "198.18.0.1", "198.51.100.9", "203.0.113.9", "224.0.0.1", "240.0.0.1", "::1", "fe80::1", "fc00::1", "::ffff:10.0.0.1", "2001:db8::1", "2002:7f00:1::", "64:ff9b::7f00:1"]) assert.ok(isBlockedIp(ip), ip);
  for (const ip of ["8.8.8.8", "1.1.1.1", "172.32.0.1", "52.84.1.1", "2606:4700::1111"]) assert.ok(!isBlockedIp(ip), ip);
});
