import { test } from "node:test";
import assert from "node:assert/strict";
import { handleAudit, validateAudit, AUDIT_LIMITS, type KV, type AuditRecord } from "../src/audit.ts";

function memKV(): KV & { m: Map<string, string> } {
  const m = new Map<string, string>();
  return { m, get: async (k) => m.get(k) ?? null, put: async (k, v) => void m.set(k, v) };
}
const good = { url: "example.com.au", name: "Sam", email: "sam@example.com.au", business_type: "plumber", message: "hi", website: "" };
function req(body: unknown, ip = "1.2.3.4", raw?: string) {
  return new Request("https://api.test/audit", {
    method: "POST",
    headers: { "cf-connecting-ip": ip, "content-type": "application/json" },
    body: raw ?? JSON.stringify(body),
  });
}
function setup() {
  const AUDITS = memKV();
  const calls: AuditRecord[] = [];
  const deps = {
    notify: async (_e: unknown, ev: { record: AuditRecord }) => void calls.push(ev.record),
    now: () => Date.UTC(2026, 10, 30, 6, 0, 0),
    randomId: () => "abc123",
  };
  return { env: { AUDITS }, AUDITS, calls, deps };
}

test("valid request stores with timestamp and notifies", async () => {
  const { env, AUDITS, calls, deps } = setup();
  const r = await handleAudit(req(good), env, deps);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true });
  const rec = JSON.parse(AUDITS.m.get("audit:abc123")!);
  assert.equal(rec.created_at, "2026-11-30T06:00:00.000Z");
  assert.equal(rec.url, "https://example.com.au/");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].email, good.email);
});

test("honeypot returns fake ok, stores and notifies nothing", async () => {
  const { env, AUDITS, calls, deps } = setup();
  const r = await handleAudit(req({ ...good, website: "http://spam" }), env, deps);
  assert.equal(r.status, 200);
  assert.equal(calls.length, 0);
  assert.equal([...AUDITS.m.keys()].filter((k) => k.startsWith("audit:")).length, 0);
});

test("validation errors", async () => {
  const { env, calls, deps } = setup();
  const cases: [unknown, string][] = [
    [{ ...good, name: "" }, "name_required"],
    [{ ...good, email: "nope" }, "email_invalid"],
    [{ ...good, url: "" }, "url_required"],
    [{ ...good, url: "javascript:alert(1)" }, "url_invalid"],
    [{ ...good, url: "localhost" }, "url_invalid"],
    [{ ...good, message: "x".repeat(AUDIT_LIMITS.message + 1) }, "message_too_long"],
    [{ ...good, name: 5 }, "name_required"],
    [[1], "invalid_body"],
  ];
  for (const [b, err] of cases) {
    const r = await handleAudit(req(b, "9.9." + Math.random()), env, deps);
    assert.equal(r.status, 400, err);
    assert.equal((await r.json() as any).error, err);
  }
  assert.equal(calls.length, 0);
});

test("invalid json and oversize", async () => {
  const { env, deps } = setup();
  assert.equal((await handleAudit(req(null, "5.5.5.5", "{bad"), env, deps)).status, 400);
  const big = JSON.stringify({ ...good, message: "x".repeat(20000) });
  assert.equal((await handleAudit(req(null, "5.5.5.6", big), env, deps)).status, 413);
});

test("rate limit per IP, other IP unaffected", async () => {
  const { env, deps } = setup();
  for (let i = 0; i < AUDIT_LIMITS.perIpPerHour; i++) {
    assert.equal((await handleAudit(req(good, "7.7.7.7"), env, deps)).status, 200);
  }
  assert.equal((await handleAudit(req(good, "7.7.7.7"), env, deps)).status, 429);
  assert.equal((await handleAudit(req(good, "8.8.8.8"), env, deps)).status, 200);
});

test("non-POST rejected; notify failure does not fail visitor", async () => {
  const { env, AUDITS, deps } = setup();
  assert.equal((await handleAudit(new Request("https://api.test/audit"), env, deps)).status, 405);
  const r = await handleAudit(req(good), env, { ...deps, notify: async () => { throw new Error("tg down"); } });
  assert.equal(r.status, 200);
  assert.ok(AUDITS.m.has("audit:abc123"));
});

test("validateAudit strips control chars", () => {
  const v = validateAudit({ ...good, name: "Sa\u0000m" });
  assert.ok(v.ok && v.value.name === "Sam");
});
