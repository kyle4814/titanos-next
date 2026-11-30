// Same-origin mount (2026-11-30): titanos.tech/api/portal/* reaches the Worker with the prefix dropped; nothing else is rewritten.
import { test } from "node:test";
import assert from "node:assert/strict";
import { unmount, MOUNT } from "../src/mount.ts";

test("mount prefix is /api/portal", () => assert.equal(MOUNT, "/api/portal"));
test("prefixed path drops the prefix, keeps query", () => {
  const r = unmount(new Request("https://titanos.tech/api/portal/auth/request?x=1"));
  assert.equal(r.url, "https://titanos.tech/auth/request?x=1");
});
test("bare prefix maps to /", () => assert.equal(new URL(unmount(new Request("https://titanos.tech/api/portal")).url).pathname, "/"));
test("custom-domain path is untouched (same object)", () => {
  const q = new Request("https://x.titanos.tech/health");
  assert.equal(unmount(q), q);
});
test("look-alike prefix is NOT stripped", () => {
  const q = new Request("https://titanos.tech/api/portalx/health");
  assert.equal(unmount(q), q);
});
test("POST body, method and headers survive", async () => {
  const r = unmount(new Request("https://titanos.tech/api/portal/book", { method: "POST", headers: { "content-type": "application/json", origin: "https://titanos.tech" }, body: '{"a":1}' }));
  assert.equal(r.method, "POST");
  assert.equal(r.headers.get("origin"), "https://titanos.tech");
  assert.equal(await r.text(), '{"a":1}');
});
