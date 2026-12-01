// Integrations console backend (lane w52/console). ONE read-only route: GET /app/integrations/console (owner session).
// It folds what other lanes store into a single view: connected integrations, status, last delivery, errors and where to manage each.
// Tables owned by other lanes (webhook_endpoint, outbound_delivery, notifier_channel, psa_connection, siem_destination, dns_connection,
// import_batch; docs/INTEGRATIONS_ARCHITECTURE.md sections 3.2 and 4) are read ONLY if they exist: a missing table means that area is
// "not open yet" and the console says so, never a guess. Nothing here writes, sends, or reads a secret column.
import type { D1Like } from "./env.ts";
import type { Account } from "./store.ts";
import type { Deps } from "./service.ts";
import * as svc from "./service.ts";
import { json } from "./http.ts";

export type SectionId = "keys" | "webhooks" | "notifiers" | "psa" | "siem" | "dns" | "data";
export type Health = "healthy" | "failing" | "paused" | "disabled" | "idle";
export interface ConsoleSection { id: SectionId; label: string; href: string; available: boolean; connected: number; failing: number; note: string }
export interface ConsoleItem { section: SectionId; id: string; name: string; status: Health; enabled: boolean; lastDeliveryAt: number | null; lastDeliveryState: string | null; lastError: string | null; deadCount: number; pendingCount: number }
export interface ConsoleError { section: SectionId; targetId: string; at: number; state: string; status: number | null; message: string }
export interface ConsoleView { generatedAt: number; sections: ConsoleSection[]; items: ConsoleItem[]; recentErrors: ConsoleError[] }

export const CONSOLE_PATH = "/app/integrations/console";
const MAX_DELIVERIES = 500, MAX_ERRORS = 20, MAX_ITEMS = 100, MSG_MAX = 160;

const META: Record<SectionId, { label: string; href: string; table: string | null; kind?: "webhook" | "notifier" | "psa"; note: string }> = {
  keys: { label: "API keys", href: "/app/keys", table: null, note: "Keys let software call TITANOS on your account." },
  webhooks: { label: "Webhooks", href: "/app/integrations/webhooks", table: "webhook_endpoint", kind: "webhook", note: "Signed events sent to an address you choose." },
  notifiers: { label: "Notifications", href: "/app/integrations/notifiers", table: "notifier_channel", kind: "notifier", note: "Alerts to chat and email." },
  psa: { label: "PSA tickets", href: "/app/integrations/psa", table: "psa_connection", kind: "psa", note: "Tickets in your service desk tool." },
  siem: { label: "SIEM", href: "/app/integrations/siem", table: "siem_destination", note: "Findings and events into your security log tool." },
  dns: { label: "DNS connections", href: "/app/integrations/dns", table: "dns_connection", note: "Let TITANOS apply a DNS fix you approve." },
  data: { label: "Import and export", href: "/app/integrations/data", table: "import_batch", note: "CSV and JSON in and out." },
};
const ORDER: SectionId[] = ["keys", "webhooks", "notifiers", "psa", "siem", "dns", "data"];

const SAFE_TABLE = /^[a-z_]+$/;
async function tableExists(db: D1Like, name: string): Promise<boolean> {
  if (!SAFE_TABLE.test(name)) return false;
  try { return !!(await db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?").bind(name).first()); } catch { return false; }
}
// A message shown in the console: bounded, one line, with anything that looks like a credential or a URL path removed.
export function safeMessage(v: unknown): string {
  let s = typeof v === "string" ? v : "";
  s = s.replace(/https?:\/\/([^\s/?#]+)[^\s]*/gi, "https://$1/...").replace(/\b(tk_|whsec_|ss_|ll_|sk_|xox[a-z]-|ghp_)[A-Za-z0-9_\-]{6,}/g, "[removed]").replace(/\s+/g, " ").trim();
  return s.length > MSG_MAX ? s.slice(0, MSG_MAX - 3) + "..." : s;
}
// Show where a webhook goes without showing a path or query that may hold a token.
export function hostOnly(url: unknown): string {
  try { const u = new URL(String(url)); return u.protocol === "https:" ? u.host : ""; } catch { return ""; }
}
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v)) ? Number(v) : null);

interface DeliveryRow { target_kind: string; target_id: string; state: string; last_status: unknown; last_error: unknown; created_at: unknown; delivered_at: unknown }
const KIND_TO_SECTION: Record<string, SectionId> = { webhook: "webhooks", notifier: "notifiers", psa: "psa" };

function health(enabledStatus: string | null, last: DeliveryRow | undefined, dead: number): Health {
  if (enabledStatus === "disabled") return "disabled";
  if (enabledStatus === "paused") return "paused";
  if (!last) return "idle";
  const code = num(last.last_status);
  if (last.state === "dead") return "failing";
  if (last.state === "pending" && code !== null && code >= 400) return "failing";
  if (dead > 0 && last.state !== "success") return "failing";
  return "healthy";
}

export async function buildConsole(d: Deps, a: Account, db: D1Like | undefined): Promise<ConsoleView> {
  const now = d.now();
  const sections: ConsoleSection[] = [], items: ConsoleItem[] = [], errors: ConsoleError[] = [];

  // Keys: real, from the same store the keys page uses.
  const keys = await svc.listKeys(d, a);
  const activeKeys = keys.filter((k) => !k.revoked);
  for (const k of activeKeys.slice(0, MAX_ITEMS)) {
    items.push({ section: "keys", id: k.id, name: k.prefix ?? "older key", status: "healthy", enabled: true, lastDeliveryAt: null, lastDeliveryState: null, lastError: null, deadCount: 0, pendingCount: 0 });
  }
  sections.push({ id: "keys", label: META.keys.label, href: META.keys.href, available: true, connected: activeKeys.length, failing: 0, note: META.keys.note });

  // Deliveries (one engine for webhooks, notifiers and PSA), newest first, folded per target.
  const present: Partial<Record<SectionId, boolean>> = {};
  if (db) for (const id of ORDER) { const t = META[id].table; if (t) present[id] = await tableExists(db, t); }
  const deliveriesOn = !!db && await tableExists(db, "outbound_delivery");
  const byTarget = new Map<string, { last?: DeliveryRow; dead: number; pending: number }>();
  if (db && deliveriesOn) {
    let rows: DeliveryRow[] = [];
    try {
      rows = (await db.prepare("SELECT target_kind, target_id, state, last_status, last_error, created_at, delivered_at FROM outbound_delivery WHERE account_id = ? ORDER BY created_at DESC LIMIT ?").bind(a.id, MAX_DELIVERIES).all<DeliveryRow>()).results;
    } catch { rows = []; }
    for (const r of rows) {
      const k = `${r.target_kind}|${r.target_id}`;
      const e = byTarget.get(k) ?? { dead: 0, pending: 0 };
      if (!e.last) e.last = r;
      if (r.state === "dead") e.dead++;
      if (r.state === "pending" || r.state === "inflight") e.pending++;
      byTarget.set(k, e);
      const sec = KIND_TO_SECTION[r.target_kind];
      if (sec && (r.state === "dead" || (typeof r.last_error === "string" && r.last_error !== "")) && errors.length < MAX_ERRORS) {
        errors.push({ section: sec, targetId: String(r.target_id), at: num(r.created_at) ?? 0, state: String(r.state), status: num(r.last_status), message: safeMessage(r.last_error) || (r.state === "dead" ? "Delivery failed after every retry." : "Delivery failed.") });
      }
    }
  }

  // Webhook endpoints: columns named in the spec (id, account_id, url, description, status); the secret columns are never selected.
  if (db && present.webhooks) {
    let eps: { id: string; url: string; description: string | null; status: string }[] = [];
    try { eps = (await db.prepare("SELECT id, url, description, status FROM webhook_endpoint WHERE account_id = ? ORDER BY created_at DESC LIMIT ?").bind(a.id, MAX_ITEMS).all<{ id: string; url: string; description: string | null; status: string }>()).results; } catch { eps = []; }
    for (const ep of eps) {
      const f = byTarget.get(`webhook|${ep.id}`);
      const st = health(ep.status, f?.last, f?.dead ?? 0);
      const host = hostOnly(ep.url);
      items.push({ section: "webhooks", id: String(ep.id), name: safeMessage(ep.description) || host || "Webhook endpoint", status: st, enabled: ep.status === "active", lastDeliveryAt: f?.last ? num(f.last.delivered_at) ?? num(f.last.created_at) : null, lastDeliveryState: f?.last?.state ?? null, lastError: f?.last && typeof f.last.last_error === "string" && f.last.last_error ? safeMessage(f.last.last_error) : null, deadCount: f?.dead ?? 0, pendingCount: f?.pending ?? 0 });
    }
  }
  // Notifier and PSA targets: names live in tables whose columns this lane does not own, so they show by delivery history only.
  for (const [k, f] of byTarget) {
    const [kind, id] = k.split("|");
    const sec = KIND_TO_SECTION[kind];
    if (!sec || sec === "webhooks" || !present[sec] || items.length >= MAX_ITEMS * 3) continue;
    items.push({ section: sec, id, name: `${META[sec].label} ${id.slice(0, 8)}`, status: health(null, f.last, f.dead), enabled: true, lastDeliveryAt: f.last ? num(f.last.delivered_at) ?? num(f.last.created_at) : null, lastDeliveryState: f.last?.state ?? null, lastError: f.last && typeof f.last.last_error === "string" && f.last.last_error ? safeMessage(f.last.last_error) : null, deadCount: f.dead, pendingCount: f.pending });
  }

  for (const id of ORDER.slice(1)) {
    const m = META[id];
    let connected = 0;
    const available = !!present[id];
    if (db && available && m.table) {
      try { connected = num((await db.prepare(`SELECT COUNT(*) AS n FROM ${m.table} WHERE account_id = ?`).bind(a.id).first<{ n: unknown }>())?.n) ?? 0; } catch { connected = 0; }
      if (connected === 0) connected = items.filter((i) => i.section === id).length;
    }
    const failing = items.filter((i) => i.section === id && i.status === "failing").length;
    sections.push({ id, label: m.label, href: m.href, available, connected, failing, note: available ? m.note : "Not open yet. Nothing is connected here." });
  }
  errors.sort((x, y) => y.at - x.at);
  return { generatedAt: now, sections, items, recentErrors: errors.slice(0, MAX_ERRORS) };
}

export async function consoleRoute(d: Deps, a: Account, db: D1Like | undefined, method: string): Promise<Response> {
  if (method !== "GET") return json({ error: "method_not_allowed" }, 405);
  return json(await buildConsole(d, a, db));
}
