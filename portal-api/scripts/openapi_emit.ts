// Writes the OpenAPI 3.1 document to the two places the site reads it:
//   lib/openapi_v1.json            imported by app/developers/page.tsx at build time
//   public/openapi/titanos.v1.json a downloadable copy served by the static site
// `--check` writes nothing and exits 1 when either file differs from what src/api/spec.ts produces (test/api_v1_spec.test.ts runs the same comparison).
// Run: node --experimental-strip-types portal-api/scripts/openapi_emit.ts [--check]
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { specJson } from "../src/api/spec.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const TARGETS = ["lib/openapi_v1.json", "public/openapi/titanos.v1.json"].map((p) => join(ROOT, p));
const want = specJson();
if (process.argv.includes("--check")) {
  const bad = TARGETS.filter((t) => { try { return readFileSync(t, "utf8") !== want; } catch { return true; } });
  if (bad.length) { console.error("openapi drift, regenerate with: node --experimental-strip-types portal-api/scripts/openapi_emit.ts\n" + bad.join("\n")); process.exit(1); }
  console.log("openapi files match src/api/spec.ts");
} else {
  for (const t of TARGETS) { mkdirSync(dirname(t), { recursive: true }); writeFileSync(t, want); }
  console.log("wrote " + TARGETS.join(", "));
}
