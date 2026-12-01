// Route table for the DNS connector (lane dns). ONE registration line in index.ts calls dnsRoute. Session auth only (the caller passes the
// session-authenticated account); API keys never get here. Paths work with or without the /v1 prefix the integrations layer will add.
import { HttpError, type Deps } from "../service.ts";
import type { Account } from "../store.ts";
import { json } from "../http.ts";
import * as dns from "./service.ts";

const MAX_BODY = 16 * 1024;
async function body(req: Request): Promise<Record<string, unknown>> {
  const t = await req.text();
  if (t.length > MAX_BODY) throw new HttpError(413, "body_too_large");
  if (!t) return {};
  try { const j = JSON.parse(t); return j && typeof j === "object" && !Array.isArray(j) ? j : {}; } catch { throw new HttpError(400, "invalid_json"); }
}
export async function dnsRoute(req: Request, path: string, d: Deps, a: Account, guard: (scope: string) => Promise<void> = async () => {}): Promise<Response | null> {
  const seg = path.replace(/^\/v1(?=\/)/, "").split("/").filter(Boolean); const m = req.method;
  if (seg[0] === "dns" && seg[1] === "connections") {
    if (seg.length === 2 && m === "POST") { const b = await body(req); await guard("dns_connect"); return json(await dns.createConnection(d, a, b), 201); }
    if (seg.length === 2 && m === "GET") return json(await dns.listConnections(d, a));
    if (seg.length === 3 && m === "DELETE") return json(await dns.deleteConnection(d, a, seg[2]));
    return null;
  }
  if (seg[0] !== "domains" || seg[2] !== "dns" || seg.length < 4) return null;
  const id = seg[1], what = seg[3];
  if (what === "consent" && seg.length === 4) {
    if (m === "GET") return json(await dns.getConsent(d, a, id, new URL(req.url).searchParams.get("mx") === "1"));
    if (m === "PUT") { const b = await body(req); await guard("dns_consent"); return json(await dns.grantConsent(d, a, id, b)); }
    if (m === "DELETE") return json(await dns.revokeConsent(d, a, id));
  }
  if (what === "plan" && seg.length === 4 && m === "POST") { const b = await body(req); await guard("dns_plan"); return json(await dns.planChange(d, a, id, b)); }
  if (what === "apply" && seg.length === 4 && m === "POST") { const b = await body(req); await guard("dns_apply"); return json(await dns.applyChange(d, a, id, b)); }
  if (what === "changes" && seg.length === 4 && m === "GET") return json(await dns.listChanges(d, a, id));
  if (what === "changes" && seg.length === 6 && seg[5] === "undo" && m === "POST") { await guard("dns_apply"); return json(await dns.undoChange(d, a, id, seg[4])); }
  return null;
}
