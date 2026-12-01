// The Webhooks page controller (lib/webhooksPage.ts) driven against the REAL Worker handler. SYNTHETIC receiver and clock.
import { test } from "node:test";
import assert from "node:assert/strict";
import { rig, URL1 } from "./webhooks_rig.ts";
import { WebhooksController, WEBHOOKS_TEXT, type CallFn } from "../../lib/webhooksPage.ts";
import { emitEvent, attemptMany } from "../src/webhooks/service.ts";

const CONTACT = "help@example.com.au";
const viaHandler = (h: ReturnType<typeof rig>["h"], session: string | null): CallFn => async (method, path, body) => {
  const r = await h.req(method, path, { token: session ?? undefined, body });
  const text = await r.text(); let j: any = null; try { j = text ? JSON.parse(text) : null; } catch { /* */ }
  if (!r.ok) throw Object.assign(new Error(j?.error ?? "error"), { status: r.status, code: j?.error ?? "error" });
  return j;
};
async function ctl(opts: Parameters<typeof rig>[0] = {}) {
  const r = rig(opts); const me = await r.h.login("owner@example.com.au");
  return { ...r, me, c: new WebhooksController(viaHandler(r.h, me.session), CONTACT, () => true) };
}
test("load: ready with the catalogue, honest about which events are sent today", async () => {
  const { c } = await ctl(); await c.load();
  assert.equal(c.state.status, "ready"); assert.deepEqual(c.state.endpoints, []); assert.ok(c.state.events.length >= 30);
  assert.deepEqual(c.state.events.filter((e) => e.emitted).map((e) => e.type), ["webhook.endpoint.disabled"]);
});
test("create shows the secret once in state.fresh only; the list never carries it; dismiss clears it", async () => {
  const { c } = await ctl(); await c.load(); await c.create({ url: URL1, description: "CRM", eventTypes: ["finding.*"] });
  assert.match(c.state.fresh!.secret, /^whsec_/); assert.equal(c.state.fresh!.kind, "created"); assert.equal(c.state.endpoints.length, 1);
  assert.doesNotMatch(JSON.stringify(c.state.endpoints), /whsec_/); assert.deepEqual(c.state.endpoints[0].eventTypes, ["finding.*"]);
  c.dismissFresh(); assert.equal(c.state.fresh, null);
  await c.load(); assert.equal(c.state.fresh, null, "a plain reload forgets the secret and never rebuilds it");
});
test("errors become plain words, never codes; every text has no dash and no AI-tell word", async () => {
  const { c } = await ctl(); await c.load(); await c.create({ url: "http://x.example.com" });
  assert.equal(c.state.message, WEBHOOKS_TEXT.https_required); assert.equal(c.state.endpoints.length, 0);
  await c.create({ url: "https://10.0.0.1/x" }); assert.equal(c.state.message, WEBHOOKS_TEXT.ip_literal);
  for (const t of Object.values(WEBHOOKS_TEXT)) { assert.doesNotMatch(t, /[–—]/); assert.doesNotMatch(t, /\b(delve|leverage|robust|holistic|landscape|cutting-edge|synergy|ecosystem|streamline)\b/i); }
});
test("test ping, delivery log, replay, pause, rotate and delete all work through the page controller", async () => {
  const { c, wh, me } = await ctl(); await c.load(); await c.create({ url: URL1 }); const id = c.state.endpoints[0].id;
  await c.test(id); assert.match(c.state.message, /^Test delivered/); assert.equal(c.state.deliveries[id].rows[0].eventType, "webhook.test");
  const em = await emitEvent(wh, { type: "finding.opened", accountId: me.account.id }); await attemptMany(wh, me.account.id, em.deliveryIds);
  await c.loadDeliveries(id); assert.equal(c.state.deliveries[id].rows.length, 2);
  const real = c.state.deliveries[id].rows.find((r) => r.eventType === "finding.opened")!;
  await c.replay(id, real.id); assert.match(c.state.message, /^Sent again/); assert.equal(c.state.deliveries[id].rows.length, 3);
  await c.rotate(id); assert.equal(c.state.fresh!.kind, "rotated"); assert.ok(c.state.endpoints[0].previousSecretUntil);
  await c.setStatus(id, "paused"); assert.equal(c.state.endpoints[0].status, "paused");
  await c.setStatus(id, "active"); assert.equal(c.state.endpoints[0].status, "active");
  await c.remove(id); assert.equal(c.state.endpoints.length, 0);
});
test("closed when the feature is off (503), signed out on 401", async () => {
  const { c, h } = await ctl(); delete h.deps.webhooks; await c.load();
  assert.equal(c.state.status, "closed"); assert.match(c.state.message, /not open yet/);
  const out = rig(); const anon = new WebhooksController(viaHandler(out.h, null), CONTACT, () => true); await anon.load(); assert.equal(anon.state.status, "signedout");
  const nope = new WebhooksController(viaHandler(out.h, null), CONTACT, () => false); await nope.load(); assert.equal(nope.state.status, "signedout");
});
