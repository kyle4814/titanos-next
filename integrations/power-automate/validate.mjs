// Offline validation of the Power Automate connector definition. Run: node integrations/power-automate/validate.mjs (also run by scripts/test_ipaas.mjs).
// Checks the Swagger 2.0 file against the OpenAPI 3.1 snapshot and the event list, and the webhook trigger markers. It does not import the file
// into a Power Platform environment (that needs an account) and does not run paconn.
import assert from "node:assert/strict";
import { join } from "node:path";
import { INT, OPS, EVENTS, BASE, readJson, requiredInputs, checkManifest, checkSnapshotFresh, lintCopy, checkOps, runMain, walk, read } from "../_validate/lib.mjs";

export async function validate() {
  checkManifest("power-automate"); checkSnapshotFresh(); lintCopy("power-automate");
  const dir = join(INT, "power-automate");
  const sw = readJson(join(dir, "apiDefinition.swagger.json"));
  assert.equal(sw.swagger, "2.0");
  assert.equal(sw.openapi, undefined, "Power Platform imports 2.0 here; 3.1 must not leak through");
  assert.deepEqual(sw.schemes, ["https"]);
  assert.equal("https://" + sw.host + sw.basePath, BASE);
  assert.ok(sw.info.title && sw.info.description && sw.info.version);
  assert.deepEqual(sw.securityDefinitions.api_key, { type: "apiKey", in: "header", name: "Authorization", description: sw.securityDefinitions.api_key.description });
  assert.deepEqual(sw.security, [{ api_key: [] }]);
  // no 3.x only keywords anywhere
  const text = read(join(dir, "apiDefinition.swagger.json"));
  assert.equal(/"type":\s*\[/.test(text), false, "type arrays are OpenAPI 3.1");
  for (const kw of ["components", "requestBody", "oneOf", "anyOf", "$defs", "const", "prefixItems", "jsonSchemaDialect"]) assert.equal(new RegExp(`"${kw.replace("$", "\\$")}"\\s*:`).test(text), false, `3.x keyword ${kw}`);
  // $refs resolve
  for (const m of text.matchAll(/"\$ref":\s*"([^"]+)"/g)) { const k = m[1].replace("#/definitions/", ""); assert.ok(m[1].startsWith("#/definitions/") && sw.definitions[k], `unresolved ref ${m[1]}`); }
  // every operation, once, with the spec's method, path and id
  const ids = [];
  for (const op of OPS) {
    const item = sw.paths["/v1" + op.path];
    assert.ok(item, `no path ${op.path}`);
    const o = item[op.method.toLowerCase()];
    assert.ok(o, `${op.id}: no ${op.method}`);
    assert.equal(o.operationId, op.id); ids.push(o.operationId);
    assert.ok(o.summary && o.summary.length <= 120, `${op.id}: summary`);
    for (const k of requiredInputs(op)) {
      const p = o.parameters.find((x) => x.name === k && x.in !== "body");
      if (p) assert.equal(p.required, true, `${op.id}: ${k} must be required`);
      else assert.ok(o.parameters.find((x) => x.in === "body")?.required, `${op.id}: ${k} comes from the body, which must be required`);
    }
    const okCode = Object.keys(o.responses).find((c) => /^2/.test(c));
    assert.ok(okCode && o.responses[okCode].schema, `${op.id}: success response with a schema`);
    assert.equal(o.responses.default.schema.$ref, "#/definitions/Problem");
  }
  checkOps(ids, "power-automate");
  // triggers
  const allIds = new Set();
  for (const e of EVENTS) {
    const item = sw.paths[`/v1/ipaas/hooks/${e.type}`];
    assert.ok(item, `${e.type}: no trigger`);
    assert.ok(item["x-ms-notification-content"].schema.$ref, `${e.type}: notification content`);
    const p = item.post;
    assert.equal(p["x-ms-trigger"], "single");
    assert.equal(p["x-ms-visibility"] === "internal", !e.emitted, `${e.type}: hidden exactly when not firing`);
    if (!e.emitted) assert.match(p.description, /Not firing yet/);
    const body = p.parameters.find((x) => x.in === "body");
    assert.deepEqual(body.schema.required, ["target_url"]);
    assert.equal(body.schema.properties.target_url["x-ms-notification-url"], true);
    assert.equal(body.schema.properties.target_url["x-ms-visibility"], "internal");
    assert.equal(p.responses[201].headers.Location.type, "string", `${e.type}: Location header is how Power Automate unsubscribes`);
    assert.equal(allIds.has(p.operationId), false, `duplicate operationId ${p.operationId}`); allIds.add(p.operationId);
  }
  for (const id of ids) assert.equal(allIds.has(id), false, `operationId ${id} reused by a trigger`);
  const props = readJson(join(dir, "apiProperties.json")).properties;
  assert.equal(props.connectionParameters.api_key.type, "securestring");
  assert.match(props.iconBrandColor, /^#[0-9a-f]{6}$/i);
  const settings = readJson(join(dir, "settings.json"));
  assert.equal(settings.apiDefinition, "apiDefinition.swagger.json"); assert.equal(settings.apiProperties, "apiProperties.json");
  assert.ok(walk(dir).some((f) => f.endsWith("README.md")));
}
runMain(import.meta, validate);
