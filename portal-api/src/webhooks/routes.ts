// Session-authenticated webhook routes (the owner console). One registration line in src/index.ts calls webhookRoute(); it returns
// undefined for a path that is not its own so the router carries on to its 404.
//   GET  /webhooks/catalogue                 the event catalogue (types, fields, whether anything emits it today)
//   GET/POST /webhooks                       list, create (secret shown once)
//   GET/PATCH/DELETE /webhooks/:id           read, edit or pause or re-enable (replay_dead), delete
//   POST /webhooks/:id/rotate-secret         new secret, old one keeps signing for 24 h
//   POST /webhooks/:id/test                  one signed webhook.test ping
//   GET  /webhooks/:id/deliveries            delivery log (limit, cursor, state)
//   POST /webhooks/:id/replay                bulk replay by time range (max 1000)
//   GET  /deliveries/:id                     one delivery with every attempt
//   POST /deliveries/:id/replay              replay one delivery, same webhook-id, fresh timestamp
import { HttpError, type Deps } from "../service.ts";
import type { Account } from "../store.ts";
import { json } from "../http.ts";
import { API_VERSION, EVENT_CATALOGUE, TEST_EVENT } from "./catalogue.ts";
import * as w from "./service.ts";

const MAX_BODY = 16 * 1024;
async function readBody(req: Request): Promise<Record<string, unknown>> {
  const t = await req.text();
  if (t.length > MAX_BODY) throw new HttpError(413, "body_too_large");
  if (!t) return {};
  try { const j = JSON.parse(t); return j && typeof j === "object" && !Array.isArray(j) ? j : {}; } catch { throw new HttpError(400, "invalid_json"); }
}
export async function webhookRoute(req: Request, path: string, d: Deps, a: Account, count: (scope: string) => Promise<void>): Promise<Response | undefined> {
  const m = req.method, seg = path.split("/").filter(Boolean);
  if (seg[0] === "deliveries") {
    if (seg.length === 2 && m === "GET") return json(await w.getDelivery(d, a, seg[1]));
    if (seg.length === 3 && seg[2] === "replay" && m === "POST") { await count("webhook_edit"); return json(await w.replayDelivery(d, a, seg[1]), 201); }
    return undefined;
  }
  if (seg[0] !== "webhooks") return undefined;
  if (seg.length === 2 && seg[1] === "catalogue" && m === "GET") return json({ api_version: API_VERSION, test_event: TEST_EVENT, events: EVENT_CATALOGUE });
  if (seg.length === 1 && m === "GET") return json(await w.listEndpoints(d, a));
  if (seg.length === 1 && m === "POST") { await count("webhook_edit"); return json(await w.createEndpoint(d, a, await readBody(req)), 201); }
  const id = seg[1];
  if (seg.length === 2 && m === "GET") return json(await w.getEndpoint(d, a, id));
  if (seg.length === 2 && m === "PATCH") { await count("webhook_edit"); return json(await w.updateEndpoint(d, a, id, await readBody(req))); }
  if (seg.length === 2 && m === "DELETE") return json(await w.deleteEndpoint(d, a, id));
  if (seg.length === 3 && seg[2] === "rotate-secret" && m === "POST") { await count("webhook_edit"); return json(await w.rotateSecret(d, a, id)); }
  if (seg.length === 3 && seg[2] === "test" && m === "POST") { await count("webhook_edit"); return json(await w.sendTest(d, a, id)); }
  if (seg.length === 3 && seg[2] === "deliveries" && m === "GET") { const u = new URL(req.url).searchParams; return json(await w.listDeliveries(d, a, id, { limit: u.get("limit"), cursor: u.get("cursor"), state: u.get("state") })); }
  if (seg.length === 3 && seg[2] === "replay" && m === "POST") { await count("webhook_edit"); return json(await w.replayRange(d, a, id, await readBody(req))); }
  return undefined;
}
