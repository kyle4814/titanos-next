import test from "node:test";
import assert from "node:assert/strict";
import { startMock, SPEC, KEY, problem, example } from "./mock.mjs";
import { TitanosClient, TitanosError, TitanosNetworkError, OPERATIONS } from "../src/index.ts";

const methodName = (id) => id;
const noSleep = () => { const waits = []; return { waits, sleep: async (ms) => { waits.push(ms); } }; };

test("every operation in the spec has a method and a table row, and the call lands on the right route", async () => {
  const mock = await startMock();
  try {
    const c = new TitanosClient({ apiKey: KEY, baseUrl: mock.url });
    const ids = [];
    for (const [path, item] of Object.entries(SPEC.paths)) for (const [method, op] of Object.entries(item)) ids.push({ id: op.operationId, path, method: method.toUpperCase(), op });
    assert.ok(ids.length >= 14);
    for (const { id, path, method, op } of ids) {
      assert.ok(OPERATIONS[id], `OPERATIONS has ${id}`);
      assert.equal(typeof c[methodName(id)], "function", `method ${id}`);
      // build positional args from the spec: path params, then body, then nothing else
      const args = [];
      for (const p of (op.parameters || []).filter((x) => x.in === "path")) args.push(p.name === "check" ? "SPF" : `p_${p.name}`);
      if (op.requestBody) args.push(example(op.requestBody.content["application/json"].schema));
      mock.reset();
      await c[id](...args);
      assert.equal(mock.calls.length, 1, id);
      const call = mock.calls[0];
      assert.equal(call.operationId, id, `${id} routed to ${call.operationId}`);
      assert.equal(call.method, method);
      const pathParams = (op.parameters || []).filter((x) => x.in === "path");
      pathParams.forEach((p, i) => assert.equal(call.pathParams[p.name], args[i], `${id} path param ${p.name}`));
      const idem = (op.parameters || []).some((p) => p.in === "header" && p.name === "Idempotency-Key");
      assert.equal(Boolean(call.headers["idempotency-key"]), idem, `${id} idempotency header`);
      if (op.security?.length !== 0) assert.equal(call.headers.authorization, `Bearer ${KEY}`);
    }
  } finally { await mock.close(); }
});

test("query parameters, body and path escaping", async () => {
  const mock = await startMock();
  try {
    const c = new TitanosClient({ apiKey: KEY, baseUrl: mock.url + "/" });
    await c.listDomainFindings("dom 1/x", { state: "OPEN,REGRESSED", limit: 5 });
    assert.equal(mock.calls[0].pathParams.id, "dom 1/x");
    assert.deepEqual(mock.calls[0].query, { state: "OPEN,REGRESSED", limit: "5" });
    await c.addDomain({ domain: "example.com.au" });
    assert.deepEqual(mock.calls[1].body, { domain: "example.com.au" });
    assert.equal(mock.calls[1].headers["content-type"], "application/json");
    const md = await c.getReport("d1", { format: "md" });
    assert.equal(typeof md, "string");
    assert.match(md, /Report/);
    const json = await c.getReport("d1");
    assert.equal(typeof json, "object");
  } finally { await mock.close(); }
});

test("problem+json becomes TitanosError with code, requestId and needs", async () => {
  const mock = await startMock();
  try {
    const c = new TitanosClient({ apiKey: KEY, baseUrl: mock.url });
    mock.script("runScan", [problem(403, "insufficient_scope", { needs: "scans:run" })]);
    await assert.rejects(() => c.runScan("d1"), (e) => {
      assert.ok(e instanceof TitanosError);
      assert.equal(e.status, 403);
      assert.equal(e.code, "insufficient_scope");
      assert.equal(e.needs, "scans:run");
      assert.equal(e.requestId, "req_script");
      return true;
    });
    // a 4xx other than 429 is never retried
    assert.equal(mock.calls.length, 1);
  } finally { await mock.close(); }
});

test("a bad key gives 401 unauthenticated and the key never appears in the error or JSON", async () => {
  const mock = await startMock();
  try {
    const c = new TitanosClient({ apiKey: "tk_nope", baseUrl: mock.url });
    await assert.rejects(() => c.getMe(), (e) => { assert.equal(e.code, "unauthenticated"); assert.ok(!e.message.includes("tk_nope")); return true; });
    assert.ok(!JSON.stringify(c).includes("tk_nope"));
    assert.ok(!String(Object.getOwnPropertyNames(c).concat(Object.keys(c))).includes("apiKey"));
  } finally { await mock.close(); }
});

test("missing key fails before any request, public operation still works", async () => {
  const mock = await startMock();
  const saved = process.env.TITANOS_API_KEY; delete process.env.TITANOS_API_KEY;
  try {
    const c = new TitanosClient({ baseUrl: mock.url });
    await assert.rejects(() => c.getMe(), /No API key/);
    assert.equal(mock.calls.length, 0);
    const doc = await c.getOpenApi();
    assert.equal(doc.openapi ?? "3.1.0", "3.1.0");
    assert.equal(mock.calls[0].headers.authorization, undefined);
  } finally { if (saved) process.env.TITANOS_API_KEY = saved; await mock.close(); }
});

test("429 honours Retry-After then succeeds; the write reuses one idempotency key across retries", async () => {
  const mock = await startMock();
  try {
    const { waits, sleep } = noSleep();
    const c = new TitanosClient({ apiKey: KEY, baseUrl: mock.url, sleep });
    mock.script("runScan", [problem(429, "rate_limited", { headers: { "retry-after": "3" } }), problem(502, "dns_upstream")]);
    const scan = await c.runScan("d1");
    assert.equal(typeof scan, "object");
    assert.equal(mock.calls.length, 3);
    assert.deepEqual(waits, [3000, 1000]);
    const keys = new Set(mock.calls.map((x) => x.headers["idempotency-key"]));
    assert.equal(keys.size, 1);
    assert.match([...keys][0], /\S{8,}/);
  } finally { await mock.close(); }
});

test("retries stop at maxRetries and the last problem is thrown; Retry-After is capped", async () => {
  const mock = await startMock();
  try {
    const { waits, sleep } = noSleep();
    const c = new TitanosClient({ apiKey: KEY, baseUrl: mock.url, sleep, maxRetries: 1, maxRetryDelayMs: 2000 });
    mock.script("listDomains", [problem(429, "rate_limited", { headers: { "retry-after": "600" } }), problem(429, "rate_limited", { headers: { "retry-after": "600" } })]);
    await assert.rejects(() => c.listDomains(), (e) => e.status === 429 && e.retryAfter === 600);
    assert.equal(mock.calls.length, 2);
    assert.deepEqual(waits, [2000]);
  } finally { await mock.close(); }
});

test("a caller supplied idempotency key is sent as given", async () => {
  const mock = await startMock();
  try {
    const c = new TitanosClient({ apiKey: KEY, baseUrl: mock.url });
    await c.fixFinding("d1", "SPF", { idempotencyKey: "my-key-1" });
    assert.equal(mock.calls[0].headers["idempotency-key"], "my-key-1");
  } finally { await mock.close(); }
});

test("network failure is retried then surfaces as TitanosNetworkError", async () => {
  const { waits, sleep } = noSleep();
  let n = 0;
  const c = new TitanosClient({ apiKey: KEY, baseUrl: "http://x.invalid/v1", sleep, fetch: async () => { n++; throw new TypeError("fetch failed"); } });
  await assert.rejects(() => c.getMe(), (e) => e instanceof TitanosNetworkError && e.cause instanceof TypeError);
  assert.equal(n, 3);
  assert.equal(waits.length, 2);
});

test("pagination iterator follows next_cursor to the end", async () => {
  const mock = await startMock();
  try {
    const c = new TitanosClient({ apiKey: KEY, baseUrl: mock.url });
    const d = (id) => ({ id, domain: id + ".example", verified: true, verifiedAt: 1, record: { type: "TXT", name: "n", value: "v" }, level: 1, levelName: "L", lastScanAt: 1, openFindings: 0 });
    mock.script("listDomains", [{ status: 200, body: { data: [d("a"), d("b")], next_cursor: "c2" } }, { status: 200, body: { data: [d("c")], next_cursor: null } }]);
    const seen = [];
    for await (const x of c.iterListDomains({ limit: 2 })) seen.push(x.id);
    assert.deepEqual(seen, ["a", "b", "c"]);
    assert.equal(mock.calls[0].query.cursor, undefined);
    assert.equal(mock.calls[1].query.cursor, "c2");
    assert.equal(mock.calls[1].query.limit, "2");
  } finally { await mock.close(); }
});

test("caller abort is not retried", async () => {
  const mock = await startMock();
  try {
    const c = new TitanosClient({ apiKey: KEY, baseUrl: mock.url, sleep: async () => {} });
    const ac = new AbortController(); ac.abort();
    await assert.rejects(() => c.getMe({ signal: ac.signal }));
    assert.equal(mock.calls.length, 0);
  } finally { await mock.close(); }
});
