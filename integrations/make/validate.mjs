// Offline validation of the Make app definition. Run: node integrations/make/validate.mjs (also run by scripts/test_ipaas.mjs).
// Checks the folders and their JSON against the OpenAPI snapshot and the event list: every module's URL is a real API path, required inputs are
// required, every event has a webhook that attaches to and detaches from the TITANOS subscribe door. It does not open the app in Make's
// editor (that needs an account), so the file layout itself is unconfirmed until first import.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { INT, OPS, EVENTS, readJson, requiredInputs, checkManifest, checkSnapshotFresh, lintCopy, checkOps, runMain, walk, read } from "../_validate/lib.mjs";

export async function validate() {
  checkManifest("make"); checkSnapshotFresh(); lintCopy("make");
  const dir = join(INT, "make");
  for (const f of walk(dir)) if (/\.(json|imljson)$/.test(f)) JSON.parse(read(f));   // every data file parses
  const app = readJson(join(dir, "app.json"));
  const base = readJson(join(dir, "base.imljson"));
  assert.equal(base.baseUrl, "https://titanos.tech/api/portal/v1");
  assert.equal(base.headers.Authorization, "Bearer {{connection.apiKey}}");
  assert.ok(base.log.sanitize.includes("request.headers.authorization"), "the key must be kept out of logs");
  const conn = readJson(join(dir, "connections/titanos/parameters.imljson"));
  assert.deepEqual(conn.map((p) => [p.name, p.type, p.required]), [["apiKey", "password", true]]);
  assert.equal(readJson(join(dir, "connections/titanos/api.imljson")).check.url, "/me");
  // modules
  const actions = app.modules.filter((m) => m.type !== "instant_trigger");
  checkOps(actions.map((m) => m.operationId), "make");
  const specPaths = OPS.map((o) => ({ ...o, re: new RegExp("^" + o.path.replace(/\{\w+\}/g, "[^/]+") + "$") }));
  for (const m of actions) {
    const op = OPS.find((o) => o.id === m.operationId);
    const api = readJson(join(dir, m.dir, "api.imljson"));
    assert.equal(api.method, op.method, m.name);
    const shape = api.url.replace(/\{\{[^}]+\}\}/g, "x");
    assert.ok(specPaths.find((p) => p.id === op.id).re.test(shape), `${m.name}: url ${api.url} is not ${op.path}`);
    const expect = readJson(join(dir, m.dir, "expect.imljson"));
    for (const k of requiredInputs(op)) assert.ok(expect.find((f) => f.name === k && f.required), `${m.name}: ${k} must be a required parameter`);
    for (const f of expect) assert.ok(f.label, `${m.name}.${f.name}: label`);
    for (const k of Object.values({ ...(api.qs ?? {}), ...(api.body ?? {}), ...(api.headers ?? {}) })) assert.ok(expect.some((f) => k === `{{parameters.${f.name}}}`), `${m.name}: ${k} is not a declared parameter`);
    assert.ok(existsSync(join(dir, m.dir, "samples.imljson")));
    assert.ok(m.type === "search" ? !!api.response.iterate : !api.response.iterate, `${m.name}: only searches iterate`);
  }
  // webhooks and triggers: one each per event
  const triggers = app.modules.filter((m) => m.type === "instant_trigger");
  assert.deepEqual(triggers.map((m) => m.name).sort(), EVENTS.map((e) => "watch_" + e.type.replace(/\./g, "_")).sort());
  assert.deepEqual(app.webhooks.map((w) => w.event).sort(), EVENTS.map((e) => e.type).sort());
  for (const e of EVENTS) {
    const w = app.webhooks.find((x) => x.event === e.type);
    assert.equal(w.firingToday, e.emitted);
    const api = readJson(join(dir, w.dir, "api.imljson"));
    assert.equal(api.event, e.type);
    assert.deepEqual([api.attach.method, api.attach.url, api.attach.body], ["POST", "/ipaas/hooks", { target_url: "{{webhook.url}}", event: e.type, platform: "make" }]);
    assert.deepEqual([api.detach.method, api.detach.url], ["DELETE", "/ipaas/hooks/{{webhook.data.id}}"]);
    assert.equal(api.attach.response.data.id, "{{body.id}}", "the subscription id must be kept for detach");
    if (!e.emitted) assert.match(api.note, /Not firing yet/);
    const t = triggers.find((m) => m.webhook === w.name);
    assert.ok(t, `${e.type}: trigger module`);
    assert.equal(readJson(join(dir, t.dir, "samples.imljson")).type, e.type);
  }
}
runMain(import.meta, validate);
