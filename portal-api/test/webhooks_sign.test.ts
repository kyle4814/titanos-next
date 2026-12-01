// Standard Webhooks signing: the published test vector, tolerance, rotation overlap, tamper detection. SYNTHETIC.
import { test } from "node:test";
import assert from "node:assert/strict";
import { sign, signatureHeader, verify, newSecret, secretKeyBytes } from "../src/webhooks/sign.ts";

// Published vector (standard-webhooks README): secret whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw, msg_p5jXN8AQM9LWM0D4loKWxJek, 1614265330.
const SECRET = "whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw", ID = "msg_p5jXN8AQM9LWM0D4loKWxJek", TS = 1614265330, BODY = '{"test": 2432232314}';
test("matches the Standard Webhooks published vector byte for byte", async () => {
  assert.equal(await sign(SECRET, ID, TS, BODY), "v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=");
});
test("verify: good signature passes, a changed body, id, timestamp or secret fails", async () => {
  const sig = await signatureHeader([SECRET], ID, TS, BODY);
  assert.equal(await verify([SECRET], { id: ID, timestamp: String(TS), signature: sig }, BODY, TS), true);
  assert.equal(await verify([SECRET], { id: ID, timestamp: String(TS), signature: sig }, BODY + " ", TS), false);
  assert.equal(await verify([SECRET], { id: ID + "x", timestamp: String(TS), signature: sig }, BODY, TS), false);
  assert.equal(await verify([SECRET], { id: ID, timestamp: String(TS + 1), signature: sig }, BODY, TS + 1), false);
  assert.equal(await verify([newSecret()], { id: ID, timestamp: String(TS), signature: sig }, BODY, TS), false);
});
test("verify: timestamp tolerance is 5 minutes either side", async () => {
  const sig = await signatureHeader([SECRET], ID, TS, BODY), h = { id: ID, timestamp: String(TS), signature: sig };
  assert.equal(await verify([SECRET], h, BODY, TS + 300), true);
  assert.equal(await verify([SECRET], h, BODY, TS + 301), false);
  assert.equal(await verify([SECRET], h, BODY, TS - 300), true);
  assert.equal(await verify([SECRET], h, BODY, TS - 301), false);
  assert.equal(await verify([SECRET], { ...h, timestamp: "abc" }, BODY, TS), false);
});
test("rotation overlap: two signatures in one header, either secret verifies it, an unknown scheme is ignored", async () => {
  const old = newSecret(), fresh = newSecret();
  const hdr = await signatureHeader([fresh, old], ID, TS, BODY);
  assert.equal(hdr.split(" ").length, 2);
  for (const s of [old, fresh]) assert.equal(await verify([s], { id: ID, timestamp: String(TS), signature: hdr }, BODY, TS), true);
  assert.equal(await verify([old], { id: ID, timestamp: String(TS), signature: "v2,AAAA " + hdr.split(" ")[1] }, BODY, TS), true);
  assert.equal(await verify([old], { id: ID, timestamp: String(TS), signature: "v2,AAAA" }, BODY, TS), false);
});
test("generated secrets are whsec_ plus 32 random bytes and never repeat", () => {
  const a = newSecret(), b = newSecret();
  assert.match(a, /^whsec_[A-Za-z0-9+/]{43}=$/); assert.equal(secretKeyBytes(a).length, 32); assert.notEqual(a, b);
});
