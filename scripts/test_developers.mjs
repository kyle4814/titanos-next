// Developer docs gate (w52/api, 2026-12-01). Source-level, needs no build: the OpenAPI file the /developers page renders is valid 3.1,
// is byte-identical to the downloadable copy, has every operation documented with a scope and an error list, uses no em or en dashes in
// any string, claims nothing is live, and the page stays noindex until the API is deployed. Usage: node scripts/test_developers.mjs
import fs from "node:fs";
let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail = 1; };
const raw = fs.readFileSync("lib/openapi_v1.json", "utf8");
const copy = fs.existsSync("public/openapi/titanos.v1.json") ? fs.readFileSync("public/openapi/titanos.v1.json", "utf8") : "";
const spec = JSON.parse(raw);
ok(spec.openapi === "3.1.0", "OpenAPI 3.1.0");
ok(raw === copy, "public/openapi/titanos.v1.json equals lib/openapi_v1.json");
const ops = [];
for (const [p, item] of Object.entries(spec.paths)) for (const [m, op] of Object.entries(item)) ops.push({ p, m, op });
ok(ops.length >= 12, `${ops.length} operations`);
const ids = new Set();
for (const { p, m, op } of ops) {
  const tag = `${m.toUpperCase()} ${p}`;
  ok(typeof op.operationId === "string" && !ids.has(op.operationId), `${tag} has a unique operationId`); ids.add(op.operationId);
  ok(typeof op.summary === "string" && op.summary.length > 3, `${tag} has a summary`);
  ok(Array.isArray(op["x-scopes"]), `${tag} declares x-scopes`);
  if (op.operationId !== "getOpenApi") {
    ok(op["x-scopes"].length === 1, `${tag} needs exactly one scope`);
    ok(op.security?.[0]?.bearer?.[0] === op["x-scopes"][0], `${tag} security names its scope`);
    ok(["401", "403", "429"].every((c) => op.responses?.[c]), `${tag} documents 401, 403 and 429`);
    ok(op["x-mutates"] === false || op.parameters?.some((x) => x.name === "Idempotency-Key") || op.operationId === "getOpenApi", `${tag} a write takes Idempotency-Key`);
  }
}
const strings = [];
(function walk(v) { if (typeof v === "string") strings.push(v); else if (v && typeof v === "object") Object.values(v).forEach(walk); })(spec);
ok(!strings.some((s) => /[–—]/.test(s)), "no em or en dashes in any spec string");
ok(!/\b(revolutionary|seamless|robust|leverage|cutting-edge|world-class)\b/i.test(strings.join(" ")), "no hype words in the spec");
const page = fs.readFileSync("app/developers/page.tsx", "utf8");
ok(/robots:\s*{\s*index:\s*false/.test(page), "page is noindex until the API is deployed");
ok(!/[–—]/.test(page), "no em or en dashes in the page");
ok(/not deployed yet/i.test(page), "page says the live endpoint is not deployed");
ok(page.includes("@/lib/openapi_v1.json"), "page renders the generated spec, not a hand copy");
ok(!/api\.stripe\.com/.test(page + raw), "no Stripe call anywhere");
process.exit(fail);
