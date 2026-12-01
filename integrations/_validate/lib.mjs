// Shared checks for the four iPaaS validators. Written by hand, never generated: it reads the OpenAPI snapshot and the event list itself, so a
// generator bug cannot hide behind output that merely agrees with itself. No dependencies.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import Module from "node:module";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
export const INT = join(ROOT, "integrations");
export const read = (p) => readFileSync(p, "utf8");
export const readJson = (p) => JSON.parse(read(p));
export const sha = (s) => createHash("sha256").update(s).digest("hex");
export const spec = readJson(join(INT, "_source/openapi_v1.json"));
export const eventsDoc = readJson(join(INT, "_source/events.json"));
export const EVENTS = eventsDoc.events;
export const BASE = "https://titanos.tech/api/portal";

export const OPS = [];
for (const [path, item] of Object.entries(spec.paths)) for (const [method, o] of Object.entries(item)) if (o.operationId && o.operationId !== "getOpenApi") OPS.push({ id: o.operationId, method: method.toUpperCase(), path, o });
export const resolve = (s) => { let n = 0; while (s && s.$ref && n++ < 20) s = s.$ref.replace(/^#\//, "").split("/").reduce((a, k) => a[k], spec); return s; };
export function requiredInputs(op) {   // the spec's own list of required caller inputs for one operation, independent of any generated file
  const keys = (op.o.parameters ?? []).filter((p) => p.required && p.in !== "header").map((p) => p.name);
  const body = resolve(op.o.requestBody?.content?.["application/json"]?.schema);
  return [...keys, ...(body?.required ?? [])];
}
export const expectedUrl = (path, vals) => BASE + "/v1" + path.replace(/\{(\w+)\}/g, (_m, k) => encodeURIComponent(String(vals[k])));

export function walk(dir) {
  const out = [];
  for (const n of readdirSync(dir)) { const p = join(dir, n); if (statSync(p).isDirectory()) { if (n !== "node_modules") out.push(...walk(p)); } else out.push(p); }
  return out;
}
// GENERATED.json: inputs hashes equal the source files, every listed file hashes right, nothing generated is unlisted.
export function checkManifest(platform) {
  const dir = join(INT, platform);
  const m = readJson(join(dir, "GENERATED.json"));
  assert.equal(m.inputs.spec, sha(read(join(INT, "_source/openapi_v1.json"))), `${platform}: built from a different OpenAPI snapshot than the one in the repo`);
  assert.equal(m.inputs.events, sha(read(join(INT, "_source/events.json"))), `${platform}: built from a different event list`);
  for (const [rel, h] of Object.entries(m.files)) assert.equal(sha(read(join(dir, rel))), h, `${platform}/${rel} was edited by hand or is stale`);
  const hand = new Set(["README.md", "validate.mjs", "GENERATED.json"]);
  for (const f of walk(dir)) { const rel = relative(dir, f); if (!hand.has(rel) && !(rel in m.files)) assert.fail(`${platform}/${rel} is not in GENERATED.json`); }
}
// The OpenAPI snapshot must equal the live spec file once the API layer is merged (lib/openapi_v1.json); before that there is nothing to compare.
export function checkSnapshotFresh() {
  const live = join(ROOT, "lib/openapi_v1.json");
  if (existsSync(live)) assert.equal(read(live), read(join(INT, "_source/openapi_v1.json")), "integrations/_source/openapi_v1.json is stale: copy lib/openapi_v1.json over it and rerun scripts/ipaas_gen.mjs");
}
// Copy lint (client-facing text): no em or en dashes, no endorsement words.
export function lintCopy(platform) {
  const dir = join(INT, platform);
  for (const f of walk(dir)) {
    if (!/\.(md|json|js|mjs|imljson|svg)$/.test(f)) continue;
    const t = read(f);
    assert.equal(/[–—]/.test(t), false, `${relative(ROOT, f)} contains an em or en dash`);
    if (/\.md$/.test(f) || /GENERATED|README/.test(f)) continue;
  }
  const readme = read(join(dir, "README.md"));
  assert.equal(/\b(certified|endorsed|official(ly)?|partnership)\b/i.test(readme), false, `${platform}/README.md implies an endorsement`);
  for (const h of ["What works today", "What is not done", "Install"]) assert.ok(readme.includes(h), `${platform}/README.md lacks a "${h}" section`);
}
export function checkOps(ids, label) {
  assert.deepEqual([...new Set(ids)].sort(), OPS.map((o) => o.id).sort(), `${label}: operations differ from the OpenAPI snapshot`);
}
// Load a CommonJS module with some bare specifiers replaced by stubs (the platform SDKs are not installed here). The stubs stay installed for the
// life of the process, because the nodes require n8n-workflow lazily, inside execute().
const STUBS = {};
let patched = false;
export function loadWithStubs(file, stubs) {
  Object.assign(STUBS, stubs);
  if (!patched) { patched = true; const orig = Module._load; Module._load = function (req, parent, isMain) { return req in STUBS ? STUBS[req] : orig.call(this, req, parent, isMain); }; }
  for (const k of Object.keys(Module._cache)) if (k.startsWith(INT)) delete Module._cache[k];
  return Module.createRequire(import.meta.url)(file);
}
export const sampleBody = (op) => {
  const body = resolve(op.o.requestBody?.content?.["application/json"]?.schema);
  return body ? Object.fromEntries(Object.entries(body.properties).map(([k, v]) => [k, resolve(v).type === "string" ? "x.example.com.au" : 1])) : undefined;
};
export function runMain(importMeta, fn) {
  if (process.argv[1] && fileURLToPath(importMeta.url) === process.argv[1]) fn().then(() => console.log("ok"), (e) => { console.error(e.stack || e); process.exit(1); });
}
