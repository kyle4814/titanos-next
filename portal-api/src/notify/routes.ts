// Notifier routes (session auth, the signed-in app). ONE entry point, registered once in index.ts before the authenticated block.
//   GET/POST /app/notifiers            list, create          GET/PATCH/DELETE /app/notifiers/:id        read, edit, remove
//   POST /app/notifiers/:id/test       send a test message   POST /notify/confirm | /notify/unsubscribe   the two email links (token, no sign-in)
// Creating or editing a destination costs one counted() unit per IP (abuse brake); a test-send is counted per account.
import { json } from "../http.ts";
import { HttpError } from "../util.ts";
import type { Account } from "../store.ts";
import * as svc from "./service.ts";
import type { NotifyBinding, NotifyDeps } from "./types.ts";
import type { Mailer } from "../service.ts";

export const NOTIFY_PATH = /^\/(app\/notifiers(\/|$)|notify\/(confirm|unsubscribe)$)/;
const MAX_BODY = 16 * 1024;
export interface NotifyCtx { notify?: NotifyBinding; mailer: Mailer; now: () => number; siteOrigin: string }
export interface NotifyHooks { auth: () => Promise<Account>; limit: (scope: string, who?: string) => Promise<void> }

async function readBody(req: Request): Promise<Record<string, unknown>> {
  const t = await req.text();
  if (t.length > MAX_BODY) throw new HttpError(413, "body_too_large");
  if (!t) return {};
  try { const j = JSON.parse(t); if (j && typeof j === "object" && !Array.isArray(j)) return j; } catch { /* below */ }
  throw new HttpError(400, "invalid_json");
}

export async function notifyRoute(req: Request, path: string, c: NotifyCtx, h: NotifyHooks): Promise<Response | null> {
  if (!NOTIFY_PATH.test(path)) return null;
  const m = req.method, seg = path.split("/").filter(Boolean);
  const d: NotifyDeps | undefined = c.notify ? { ...c.notify, mailer: c.mailer, now: c.now, siteOrigin: c.siteOrigin } : undefined;
  if (seg[0] === "notify") {   // public token links
    if (m !== "POST") return json({ error: "method_not_allowed" }, 405);
    if (!d) throw new HttpError(503, "notifier_unavailable");
    await h.limit("notify_token");
    const token = (await readBody(req)).token;
    return json(seg[1] === "confirm" ? await svc.confirmChannel(d, token) : await svc.unsubscribeChannel(d, token));
  }
  const a = await h.auth();
  if (!d) throw new HttpError(503, "notifier_unavailable");
  if (seg.length === 2) {
    if (m === "GET") return json(await svc.listChannels(d, a));
    if (m === "POST") { const b = await readBody(req); await h.limit("notify_write"); return json(await svc.createChannel(d, a, b), 201); }
    return json({ error: "method_not_allowed" }, 405);
  }
  const id = seg[2];
  if (seg.length === 3) {
    if (m === "GET") return json(await svc.getChannel(d, a, id));
    if (m === "PATCH") { const b = await readBody(req); await h.limit("notify_write"); return json(await svc.patchChannel(d, a, id, b)); }
    if (m === "DELETE") return json(await svc.deleteChannel(d, a, id));
    return json({ error: "method_not_allowed" }, 405);
  }
  if (seg.length === 4 && seg[3] === "test") {
    if (m !== "POST") return json({ error: "method_not_allowed" }, 405);
    await h.limit("notify_test", a.id);
    return json(await svc.testChannel(d, a, id));
  }
  return json({ error: "not_found", path }, 404);
}
