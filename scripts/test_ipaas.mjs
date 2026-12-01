#!/usr/bin/env node
// Cloud-runner test for the iPaaS packages: generator drift, the four offline validators, and a mutation test per validator (a deliberately
// broken package, with its manifest hash recomputed so only the behavioural checks can catch it, must be rejected).
//   scripts/cloud_check.sh <sha> test:scripts/test_ipaas.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const INT = join(ROOT, "integrations");
const sha = (s) => createHash("sha256").update(s).digest("hex");
let failed = 0;
const step = async (name, fn) => { try { await fn(); console.log("ok  ", name); } catch (e) { failed++; console.error("FAIL", name, "\n", e.stack || e); } };

await step("generator output matches what is on disk (no drift)", () => {
  const r = spawnSync(process.execPath, [join(ROOT, "scripts/ipaas_gen.mjs"), "--check"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr + r.stdout);
});
const V = {};
for (const p of ["zapier", "make", "n8n", "power-automate"]) {
  V[p] = (await import(join(INT, p, "validate.mjs"))).validate;
  await step(`${p}: validator passes`, () => V[p]());
}
// mutation: edit a generated file, keep the manifest honest about it, and demand the validator still fails
async function mutated(platform, rel, from, to, why) {
  await step(`${platform}: validator rejects ${why}`, async () => {
    const f = join(INT, platform, rel), mf = join(INT, platform, "GENERATED.json");
    const orig = readFileSync(f, "utf8"), origMf = readFileSync(mf, "utf8");
    assert.ok(orig.includes(from), `mutation target not found in ${rel}`);
    const next = orig.replace(from, to);
    const m = JSON.parse(origMf); m.files[rel] = sha(next);
    try {
      writeFileSync(f, next); writeFileSync(mf, JSON.stringify(m, null, 2) + "\n");
      await assert.rejects(() => V[platform](), undefined, `${why} was NOT caught`);
    } finally { writeFileSync(f, orig); writeFileSync(mf, origMf); }
  });
}
await mutated("zapier", "creates/addDomain.js", '"method": "POST"', '"method": "PUT"', "an action sent with the wrong HTTP method");
await mutated("zapier", "triggers/finding_opened.js", "platform: 'zapier'", "platform: 'other'", "a subscribe that names the wrong platform");
await mutated("n8n", "nodes/TitanosTrigger/TitanosTrigger.node.js", "const TOLERANCE_SEC = 300;", "const TOLERANCE_SEC = 300000;", "a signature check with no real time window");
await mutated("n8n", "nodes/TitanosTrigger/TitanosTrigger.node.js", "crypto.timingSafeEqual(have, want)", "true", "a signature check that accepts anything");
await mutated("power-automate", "apiDefinition.swagger.json", '"x-ms-notification-url": true', '"x-ms-notification-url": false', "a trigger with no callback URL marker");
await mutated("make", "webhooks/finding_opened/api.imljson", '"method": "DELETE"', '"method": "GET"', "an unsubscribe that does not delete");
process.exit(failed ? 1 : 0);
