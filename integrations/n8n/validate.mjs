// Offline validation of the n8n package. Run: node integrations/n8n/validate.mjs (also run by scripts/test_ipaas.mjs).
// Loads the credential and both nodes with a stub of n8n-workflow, then drives them through a fake execution context: every API operation's
// request, and the trigger's subscribe, unsubscribe and webhook signature handling (with signatures made here, independently of the node).
// It does not load the nodes into a running n8n and does not run n8n's node linter.
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { INT, OPS, EVENTS, BASE, readJson, requiredInputs, expectedUrl, checkManifest, checkSnapshotFresh, lintCopy, checkOps, loadWithStubs, runMain } from "../_validate/lib.mjs";

const stubs = { "n8n-workflow": { NodeOperationError: class extends Error { constructor(node, msg) { super(msg); } } } };
const sign = (secret, id, ts, body) => "v1," + createHmac("sha256", Buffer.from(secret.replace(/^whsec_/, ""), "base64")).update(`${id}.${ts}.${body}`).digest("base64");

export async function validate() {
  checkManifest("n8n"); checkSnapshotFresh(); lintCopy("n8n");
  const dir = join(INT, "n8n");
  const pkg = readJson(join(dir, "package.json"));
  assert.equal(pkg.name, "n8n-nodes-titanos");
  assert.ok(pkg.keywords.includes("n8n-community-node-package"));
  assert.equal(pkg.n8n.n8nNodesApiVersion, 1);
  for (const f of [...pkg.n8n.credentials, ...pkg.n8n.nodes]) assert.ok(existsSync(join(dir, f)), `${f} listed in package.json but missing`);

  const { TitanosApi } = loadWithStubs(join(dir, "credentials/TitanosApi.credentials.js"), stubs);
  const cred = new TitanosApi();
  assert.equal(cred.name, "titanosApi");
  assert.ok(cred.properties.find((p) => p.name === "apiKey").typeOptions.password, "the key field must be a password field");
  assert.equal(cred.authenticate.properties.headers.Authorization, "=Bearer {{$credentials.apiKey}}");
  assert.equal(cred.test.request.url, "/v1/me");
  assert.equal(cred.properties.find((p) => p.name === "baseUrl").default, BASE);

  // ---- action node
  const { Titanos } = loadWithStubs(join(dir, "nodes/Titanos/Titanos.node.js"), stubs);
  const node = new Titanos();
  const ds = node.description;
  assert.equal(ds.name, "titanos");
  assert.deepEqual(ds.credentials, [{ name: "titanosApi", required: true }]);
  const opProps = ds.properties.filter((p) => p.name === "operation");
  const listed = opProps.flatMap((p) => p.options.map((o) => o.value));
  checkOps(listed, "n8n node");
  const resources = ds.properties.find((p) => p.name === "resource").options.map((o) => o.value);
  for (const p of opProps) assert.ok(resources.includes(p.displayOptions.show.resource[0]));
  for (const op of OPS) {
    const input = Object.fromEntries(requiredInputs(op).map((k) => [k, k === "check" ? "SPF" : k === "domain" ? "example.com.au" : "dom_1"]));
    const sent = [];
    const ctx = {
      getInputData: () => [{ json: {} }], getNode: () => ({}), continueOnFail: () => false,
      getCredentials: async () => ({ baseUrl: BASE + "/", apiKey: "tk_x" }),
      getNodeParameter: (name, _i, dflt) => (name === "operation" ? op.id : name in input ? input[name] : dflt),
      helpers: { httpRequestWithAuthentication: async function (credName, o) { sent.push({ credName, ...o }); return { ok: true }; } },
    };
    const res = await node.execute.call(ctx);
    assert.equal(sent.length, 1, op.id);
    assert.equal(sent[0].credName, "titanosApi");
    assert.equal(sent[0].method, op.method);
    assert.equal(sent[0].url, expectedUrl(op.path, input), `${op.id}: url`);
    assert.deepEqual(res[0][0].json, { ok: true });
    if (!op.o.requestBody) assert.equal(sent[0].body, undefined, `${op.id}: bodiless`);
    // an operation's params are only shown for that operation
    for (const k of requiredInputs(op)) assert.ok(ds.properties.some((p) => p.name === k && p.displayOptions.show.operation.includes(op.id) && p.required), `${op.id}: ${k} property`);
  }
  // continue on fail keeps the run alive and reports the message, not a stack
  const failing = { getInputData: () => [{ json: {} }, { json: {} }], getNode: () => ({}), continueOnFail: () => true, getCredentials: async () => ({}), getNodeParameter: (n) => (n === "operation" ? "getMe" : undefined), helpers: { httpRequestWithAuthentication: async () => { throw new Error("boom"); } } };
  const fr = await node.execute.call(failing);
  assert.deepEqual(fr[0].map((x) => x.json.error), ["boom", "boom"]);

  // ---- trigger node
  const { TitanosTrigger, verify } = loadWithStubs(join(dir, "nodes/TitanosTrigger/TitanosTrigger.node.js"), stubs);
  // the published Standard Webhooks test vector
  const V = { secret: "whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw", id: "msg_p5jXN8AQM9LWM0D4loKWxJek", ts: 1614265330, body: '{"test": 2432232314}', sig: "v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=" };
  const vh = { "webhook-id": V.id, "webhook-timestamp": String(V.ts), "webhook-signature": V.sig };
  assert.equal(verify([V.secret], vh, Buffer.from(V.body), V.ts + 10), true);
  assert.equal(verify([V.secret], vh, Buffer.from(V.body + " "), V.ts), false, "a changed body fails");
  assert.equal(verify([V.secret], vh, Buffer.from(V.body), V.ts + 301), false, "outside five minutes fails");
  assert.equal(verify([V.secret], vh, Buffer.from(V.body), V.ts - 301), false);
  assert.equal(verify(["whsec_" + Buffer.from("other").toString("base64")], vh, Buffer.from(V.body), V.ts), false, "wrong secret fails");
  assert.equal(verify([V.secret], { ...vh, "webhook-signature": "v2," + V.sig.slice(3) }, Buffer.from(V.body), V.ts), false, "only v1 is accepted");
  assert.equal(verify([V.secret], { ...vh, "webhook-signature": "v1,AAAA " + V.sig }, Buffer.from(V.body), V.ts), true, "several signatures: any may match (secret rotation)");
  assert.equal(verify([V.secret], { ...vh, "webhook-timestamp": "abc" }, Buffer.from(V.body), V.ts), false);
  assert.equal(verify([], vh, Buffer.from(V.body), V.ts), false, "no secrets, no accept");

  const t = new TitanosTrigger();
  const td = t.description;
  assert.deepEqual(td.group, ["trigger"]); assert.deepEqual(td.inputs, []);
  assert.deepEqual(td.properties[0].options.map((o) => o.value), EVENTS.map((e) => e.type));
  for (const e of EVENTS) if (!e.emitted) assert.match(td.properties[0].options.find((o) => o.value === e.type).description, /Not firing yet/);
  const wm = t.webhookMethods.default;
  const sd = {}; const posted = []; let events = ["finding.opened", "scan.completed"];
  let n = 0;
  const hctx = {
    getWorkflowStaticData: () => sd, getNodeWebhookUrl: () => "https://n8n.example.net/webhook/abc", getNodeParameter: () => events, getNode: () => ({}),
    getCredentials: async () => ({ baseUrl: BASE, apiKey: "tk_x" }),
    helpers: { httpRequestWithAuthentication: async function (_c, o) { posted.push(o); if (o.method === "POST") return { id: `whe_${++n}`, secret: "whsec_" + Buffer.from(`secret-number-${n}-0000000000000000`).toString("base64") }; return { ok: true }; } },
  };
  assert.equal(await wm.checkExists.call(hctx), false);
  assert.equal(await wm.create.call(hctx), true);
  assert.deepEqual(posted.map((p) => [p.method, p.url, p.body]), events.map((e) => ["POST", BASE + "/v1/ipaas/hooks", { target_url: "https://n8n.example.net/webhook/abc", event: e, platform: "n8n" }]));
  assert.equal(await wm.checkExists.call(hctx), true);
  events = ["finding.opened", "scan.completed", "fix.applied"];
  assert.equal(await wm.checkExists.call(hctx), false, "a new event means the subscription must be created again");
  await wm.create.call(hctx);
  assert.equal(posted.length, 3, "an event already subscribed is not subscribed twice");
  // deliveries
  const secrets = Object.values(sd.hooks).map((h) => h.secret);
  const body = JSON.stringify({ id: "evt_1", type: "finding.opened", data: {} });
  const mk = (headers, rawBody = body) => { const st = { code: 200, json: null }; const res = { status(c) { st.code = c; return this; }, json(j) { st.json = j; return this; } }; return { st, ctx: { getRequestObject: () => ({ headers, rawBody: Buffer.from(rawBody), body: JSON.parse(rawBody) }), getResponseObject: () => res, getWorkflowStaticData: () => sd, helpers: { returnJsonArray: (b) => [{ json: b }] } } }; };
  const now = Math.floor(Date.now() / 1000);
  const good = { "webhook-id": "evt_1", "webhook-timestamp": String(now), "webhook-signature": sign(secrets[1], "evt_1", now, body) };
  let r = mk(good); let out = await t.webhook.call(r.ctx);
  assert.deepEqual(out.workflowData[0][0].json.type, "finding.opened"); assert.equal(r.st.code, 200);
  for (const [label, hdrs] of [["forged", { ...good, "webhook-signature": sign(secrets[0], "evt_2", now, body) }], ["stale", { ...good, "webhook-timestamp": String(now - 3600), "webhook-signature": sign(secrets[0], "evt_1", now - 3600, body).replace(/^/, "") }], ["unsigned", { "webhook-id": "evt_1", "webhook-timestamp": String(now) }]]) {
    r = mk(hdrs); out = await t.webhook.call(r.ctx);
    assert.equal(out.noWebhookResponse, true, label); assert.equal(r.st.code, 401, label); assert.equal(out.workflowData, undefined, `${label}: starts nothing`);
  }
  r = mk(good, body + " "); out = await t.webhook.call(r.ctx); assert.equal(r.st.code, 401, "a body changed after signing is refused");
  // unsubscribe
  posted.length = 0;
  assert.equal(await wm.delete.call(hctx), true);
  assert.deepEqual(posted.map((p) => [p.method, p.url]), [1, 2, 3].map((i) => ["DELETE", BASE + `/v1/ipaas/hooks/whe_${i}`]));
  assert.equal(sd.hooks, undefined);
  const r2 = mk(good); out = await t.webhook.call(r2.ctx); assert.equal(r2.st.code, 401, "after unsubscribe nothing is accepted");
}
runMain(import.meta, validate);
