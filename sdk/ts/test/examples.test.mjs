import test from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { startMock, KEY } from "./mock.mjs";

const run = promisify(execFile);
const SDK = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const env = (mock) => ({ PATH: process.env.PATH, TITANOS_API_KEY: KEY, TITANOS_BASE_URL: mock.url });

test("the TypeScript examples run against the mock server", async () => {
  const mock = await startMock();
  try {
    const dom = { id: "d1", domain: "example.com", verified: true, verifiedAt: 1, record: { type: "TXT", name: "n", value: "v" }, level: 1, levelName: "Basic", lastScanAt: 1, openFindings: 1 };
    mock.script("listDomains", [{ status: 200, body: { data: [dom], next_cursor: null } }]);
    const a = await run(process.execPath, ["--experimental-strip-types", "--no-warnings", join(SDK, "ts/examples/scan.mjs"), "example.com"], { env: env(mock) });
    assert.match(a.stdout, /: level 1 \(example\), 1 open/);
    assert.deepEqual(mock.calls.map((c) => c.operationId), ["listDomains", "runScan"]);
    mock.reset();
    const b = await run(process.execPath, ["--experimental-strip-types", "--no-warnings", join(SDK, "ts/examples/open_findings.mjs")], { env: env(mock) });
    assert.match(b.stdout, /finding\(s\)/);
    assert.equal(mock.calls[0].query.state, "OPEN,REGRESSED");
  } finally { await mock.close(); }
});
