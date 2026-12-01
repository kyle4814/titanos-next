import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { generate, TS_OUT, PY_OUT } from "../../scripts/generate.mjs";

test("generated files are exactly what the spec produces (no hand edits, no drift)", () => {
  const { ts, py } = generate();
  assert.equal(readFileSync(TS_OUT, "utf8"), ts);
  assert.equal(readFileSync(PY_OUT, "utf8"), py);
});

test("generator output is deterministic", () => {
  assert.equal(generate().ts, generate().ts);
  assert.equal(generate().py, generate().py);
});
