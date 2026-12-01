// Runs every SDK check: generator drift, TypeScript SDK tests, Python SDK tests, CLI tests, all against the spec-driven mock server.
// cloud_check.sh test:scripts/test_sdk.mjs
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const steps = [
  ["generator drift", process.execPath, ["sdk/scripts/generate.mjs", "--check"]],
  ["typescript sdk", process.execPath, ["--experimental-strip-types", "--no-warnings", "--test", "sdk/ts/test/client.test.mjs", "sdk/ts/test/generated.test.mjs", "sdk/ts/test/examples.test.mjs"]],
  ["python sdk", "python3", ["-I", "-m", "unittest", "discover", "-v", "-s", "sdk/python/tests", "-t", "sdk/python/tests"]],
  ["cli", "python3", ["-I", "-m", "unittest", "discover", "-v", "-s", "sdk/cli/tests", "-t", "sdk/cli/tests"]],
];
let failed = 0;
for (const [name, cmd, args] of steps) {
  const r = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit" });
  console.log(`${r.status === 0 ? "PASS" : "FAIL"} ${name}`);
  if (r.status !== 0) failed++;
}
if (failed) { console.error(`${failed} sdk check(s) failed`); process.exit(1); }
console.log("all sdk checks passed");
