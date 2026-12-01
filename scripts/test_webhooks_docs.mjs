// Runs the shipped verification snippets (Node, Python, openssl) against the Standard Webhooks published test vector.
// Run: node scripts/test_webhooks_docs.mjs
import { execFileSync } from "node:child_process";
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import { verifyWebhook } from "../docs/webhooks/verify.mjs";

const SECRET = "whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw", ID = "msg_p5jXN8AQM9LWM0D4loKWxJek", TS = "1614265330", BODY = '{"test": 2432232314}';
const SIG = "v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=";
const headers = { "webhook-id": ID, "webhook-timestamp": TS, "webhook-signature": SIG };
let n = 0; const ok = (m) => { n++; console.log("ok  ", m); };

assert.equal(verifyWebhook(SECRET, headers, BODY, 1614265330), true); ok("node snippet verifies the vector");
assert.equal(verifyWebhook(SECRET, headers, BODY + " ", 1614265330), false); ok("node snippet rejects a changed body");
assert.equal(verifyWebhook(SECRET, headers, BODY, 1614265330 + 301), false); ok("node snippet rejects an old timestamp");
assert.equal(verifyWebhook(SECRET, { ...headers, "webhook-signature": "v1,AAAA " + SIG }, BODY, 1614265330), true); ok("node snippet accepts any matching signature in the list");

const py = `import sys, json; sys.path.insert(0, ${JSON.stringify(new URL("../docs/webhooks", import.meta.url).pathname)})
from verify import verify_webhook
h = json.loads(sys.argv[1]); print(verify_webhook(${JSON.stringify(SECRET)}, h, ${JSON.stringify(BODY)}, now=1614265330), verify_webhook(${JSON.stringify(SECRET)}, h, ${JSON.stringify(BODY + " ")}, now=1614265330), verify_webhook(${JSON.stringify(SECRET)}, h, ${JSON.stringify(BODY)}, now=1614265330 + 301))`;
try {
  const out = execFileSync("python3", ["-I", "-c", py.replace("sys.path.insert(0,", "sys.path.insert(0,"), JSON.stringify(headers)], { encoding: "utf8" }).trim();
  assert.equal(out, "True False False"); ok("python snippet: vector passes, changed body and old timestamp fail");
} catch (e) { if (e.code === "ENOENT") console.log("skip python (not installed)"); else throw e; }

const dir = mkdtempSync(join(tmpdir(), "whdocs-")); const f = join(dir, "body.json"); writeFileSync(f, BODY);
try {
  const out = execFileSync("bash", [new URL("../docs/webhooks/verify.sh", import.meta.url).pathname, SECRET, ID, TS, f], { encoding: "utf8" }).trim();
  assert.equal(out, SIG); ok("openssl script prints the vector signature");
} catch (e) { if (e.code === "ENOENT") console.log("skip openssl script"); else throw e; }
console.log(`${n} passed`);
