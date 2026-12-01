// Offline validation of the Zapier package. Run: node integrations/zapier/validate.mjs (also run by scripts/test_ipaas.mjs on the cloud runner).
// It loads the app with a stub of zapier-platform-core, checks structure against the OpenAPI snapshot and the event list, and drives every
// trigger and action through a fake `z` to see the exact HTTP requests they would make. It does not run Zapier's own `zapier validate`
// (that needs the Zapier CLI and an account login); do that once before any publish.
import assert from "node:assert/strict";
import { join } from "node:path";
import { INT, OPS, EVENTS, BASE, requiredInputs, expectedUrl, sampleBody, checkManifest, checkSnapshotFresh, lintCopy, checkOps, loadWithStubs, runMain, resolve } from "../_validate/lib.mjs";

export async function validate() {
  checkManifest("zapier"); checkSnapshotFresh(); lintCopy("zapier");
  const dir = join(INT, "zapier");
  const app = loadWithStubs(join(dir, "index.js"), { "zapier-platform-core": { version: "0.0.0-stub" } });
  assert.equal(app.platformVersion, "0.0.0-stub");
  assert.match(app.version, /^\d+\.\d+\.\d+$/);
  // authentication
  assert.equal(app.authentication.type, "custom");
  assert.deepEqual(app.authentication.fields.map((f) => [f.key, f.required, f.type]), [["api_key", true, "password"]]);
  assert.equal(app.authentication.test.url, BASE + "/v1/me");
  const req = app.beforeRequest[0]({ headers: {} }, {}, { authData: { api_key: "tk_abc" } });
  assert.equal(req.headers.Authorization, "Bearer tk_abc");
  // operations
  checkOps([...Object.keys(app.creates), ...Object.keys(app.searches)], "zapier");
  const calls = [];
  const z = { request: async (r) => { calls.push(r); return { data: reply(r), status: 200 }; }, errors: { Error: class extends Error { constructor(m, c, s) { super(m); this.code = c; this.status = s; } } } };
  const reply = (r) => (r.method === "GET" && /\/(domains|findings|scans)(\?|$|\/[^/]+\/(findings|scans)$)/.test(r.url.replace(BASE + "/v1", "")) ? { data: [{ id: "a" }], next_cursor: null } : { id: "whe_1", ok: true });
  for (const op of OPS) {
    const part = op.method === "GET" ? app.searches[op.id] : app.creates[op.id];
    assert.ok(part, `zapier lacks ${op.id}`);
    assert.equal(op.method === "GET" ? !!app.creates[op.id] : !!app.searches[op.id], false, `${op.id} is in both lists`);
    const need = requiredInputs(op);
    const fields = part.operation.inputFields;
    for (const k of need) assert.ok(fields.find((f) => f.key === k && f.required), `${op.id}: required input ${k} missing or optional`);
    assert.ok(part.display.label && part.display.description, `${op.id}: display text`);
    assert.ok(part.operation.sample && typeof part.operation.sample === "object", `${op.id}: sample`);
    // drive it
    const input = Object.fromEntries(need.map((k) => [k, k === "check" ? "SPF" : k === "domain" ? "example.com.au" : "dom_1"]));
    calls.length = 0;
    const out = await part.operation.perform(z, { inputData: input });
    assert.equal(calls.length, 1, `${op.id}: exactly one request`);
    const c = calls[0];
    assert.equal(c.method, op.method);
    assert.equal(c.url, expectedUrl(op.path, input), `${op.id}: url`);
    if (op.method === "GET") assert.ok(Array.isArray(out), `${op.id}: a search returns an array`);
    if (op.o.requestBody) { assert.deepEqual(c.body, Object.fromEntries(need.filter((k) => !/\{/.test(op.path) || !op.path.includes(`{${k}}`)).map((k) => [k, input[k]]))); assert.equal(c.headers["Content-Type"], "application/json"); }
    else assert.equal(c.body, undefined, `${op.id}: no body on a bodiless operation`);
  }
  // an optional header input becomes the Idempotency-Key header, a path value is URL-encoded
  calls.length = 0;
  await app.creates.runScan.operation.perform(z, { inputData: { id: "a/b c", idempotency_key: "k1" } });
  assert.equal(calls[0].url, BASE + "/v1/domains/a%2Fb%20c/scans");
  assert.equal(calls[0].headers["Idempotency-Key"], "k1");
  // errors become a readable Zapier error with the TITANOS code
  assert.throws(() => app.afterResponse[0]({ status: 403, json: { code: "insufficient_scope" } }, z), /insufficient_scope/);
  assert.equal(app.afterResponse[0]({ status: 200 }, z).status, 200);
  // triggers: one hook trigger per event, hidden exactly when nothing fires it
  assert.deepEqual(Object.keys(app.triggers).sort(), EVENTS.map((e) => e.type.replace(/\./g, "_")).sort());
  for (const e of EVENTS) {
    const t = app.triggers[e.type.replace(/\./g, "_")];
    assert.equal(t.operation.type, "hook");
    assert.equal(!!t.display.hidden, !e.emitted, `${e.type}: hidden must equal "not firing yet"`);
    if (!e.emitted) assert.match(t.display.description, /Not firing yet/, `${e.type}: description must say it is not firing`);
    assert.equal(t.operation.sample.type, e.type);
    for (const k of ["id", "type", "api_version", "created", "account_id", "data"]) assert.ok(k in t.operation.sample, `${e.type} sample lacks ${k}`);
    calls.length = 0;
    const sub = await t.operation.performSubscribe(z, { targetUrl: "https://hooks.zapier.example/x" });
    assert.deepEqual([calls[0].method, calls[0].url, calls[0].body], ["POST", BASE + "/v1/ipaas/hooks", { target_url: "https://hooks.zapier.example/x", event: e.type, platform: "zapier" }]);
    assert.equal(sub.id, "whe_1");
    await t.operation.performUnsubscribe(z, { subscribeData: { id: "whe_1" } });
    assert.deepEqual([calls[1].method, calls[1].url], ["DELETE", BASE + "/v1/ipaas/hooks/whe_1"]);
    assert.deepEqual(t.operation.perform(z, { cleanedRequest: { a: 1 } }), [{ a: 1 }]);
    calls.length = 0; await t.operation.performList(z);
    assert.equal(calls[0].url, BASE + `/v1/ipaas/samples/${e.type}`);
  }
}
runMain(import.meta, validate);
