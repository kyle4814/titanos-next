// Owner notification preferences: which notices to email or show in the app. GET/PUT /app/notify-prefs, scoped to the signed-in account.
// Storing a choice sends nothing. Today's senders (monitor alert mail, receipt mail, the in-app notice strip) do not read these choices yet;
// the page says so plainly. Defaults match what is sent today so an owner who never opens the page sees no change.
import type { D1Like } from "./env.ts";
import { HttpError } from "./util.ts";
import type { Deps } from "./service.ts";

export const TOPICS = ["fault", "scan", "invoice", "weekly"] as const;
export const CHANNELS = ["email", "inapp"] as const;
export type Topic = (typeof TOPICS)[number];
export type Channel = (typeof CHANNELS)[number];
export type Prefs = Record<Topic, Record<Channel, boolean>>;

export const DEFAULT_PREFS: Prefs = {
  fault: { email: true, inapp: true },
  scan: { email: false, inapp: true },
  invoice: { email: true, inapp: true },
  weekly: { email: false, inapp: false },
};
export const clonePrefs = (p: Prefs): Prefs => JSON.parse(JSON.stringify(p));

export interface PrefsStore {
  get(accountId: string): Promise<{ prefs: Prefs; updatedAt: number } | null>;
  put(accountId: string, prefs: Prefs, at: number): Promise<void>;
}

export class D1PrefsStore implements PrefsStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }
  async get(accountId: string) {
    const r = await this.db.prepare("SELECT prefs, updated_at FROM notify_prefs WHERE account_id = ?").bind(accountId).first<{ prefs: string; updated_at: number }>();
    if (!r) return null;
    try { return { prefs: mergeStored(JSON.parse(r.prefs)), updatedAt: r.updated_at }; } catch { return null; }
  }
  async put(accountId: string, prefs: Prefs, at: number) {
    await this.db.prepare("INSERT INTO notify_prefs (account_id, prefs, updated_at) VALUES (?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET prefs = excluded.prefs, updated_at = excluded.updated_at")
      .bind(accountId, JSON.stringify(prefs), at).run();
  }
}
export class MemoryPrefsStore implements PrefsStore {
  rows = new Map<string, { prefs: Prefs; updatedAt: number }>();
  async get(accountId: string) { const r = this.rows.get(accountId); return r ? { prefs: clonePrefs(r.prefs), updatedAt: r.updatedAt } : null; }
  async put(accountId: string, prefs: Prefs, at: number) { this.rows.set(accountId, { prefs: clonePrefs(prefs), updatedAt: at }); }
}

// Reading is forgiving (a stored row from a later version with extra keys still loads); writing is strict.
function mergeStored(raw: unknown): Prefs {
  const out = clonePrefs(DEFAULT_PREFS);
  if (raw && typeof raw === "object") for (const k of TOPICS) for (const c of CHANNELS) {
    const v = (raw as any)?.[k]?.[c];
    if (typeof v === "boolean") out[k][c] = v;
  }
  return out;
}

// Body: { prefs: { <kind>: { <channel>: boolean } } }. Partial is fine (unlisted choices keep their value); an unknown kind, channel or a non-boolean is a 400.
export function validatePatch(body: unknown): Partial<Record<Topic, Partial<Record<Channel, boolean>>>> {
  const p = body && typeof body === "object" ? (body as Record<string, unknown>).prefs : undefined;
  if (!p || typeof p !== "object" || Array.isArray(p)) throw new HttpError(400, "invalid_prefs");
  const out: Partial<Record<Topic, Partial<Record<Channel, boolean>>>> = {};
  const entries = Object.entries(p as Record<string, unknown>);
  if (entries.length === 0) throw new HttpError(400, "invalid_prefs");
  for (const [k, v] of entries) {
    if (!(TOPICS as readonly string[]).includes(k) || !v || typeof v !== "object" || Array.isArray(v)) throw new HttpError(400, "invalid_prefs");
    const ch: Partial<Record<Channel, boolean>> = {};
    const ce = Object.entries(v as Record<string, unknown>);
    if (ce.length === 0) throw new HttpError(400, "invalid_prefs");
    for (const [c, b] of ce) {
      if (!(CHANNELS as readonly string[]).includes(c) || typeof b !== "boolean") throw new HttpError(400, "invalid_prefs");
      ch[c as Channel] = b;
    }
    out[k as Topic] = ch;
  }
  return out;
}

const view = (prefs: Prefs, updatedAt: number | null) => ({ prefs, updatedAt, isDefault: updatedAt === null });
const need = (d: Deps) => { if (!d.prefs) throw new HttpError(503, "prefs_unavailable"); return d.prefs; };

export async function getPrefs(d: Deps, a: { id: string }) {
  const row = await need(d).get(a.id);
  return view(row?.prefs ?? clonePrefs(DEFAULT_PREFS), row?.updatedAt ?? null);
}
export async function putPrefs(d: Deps, a: { id: string }, body: unknown) {
  const store = need(d);
  const patch = validatePatch(body);
  const cur = (await store.get(a.id))?.prefs ?? clonePrefs(DEFAULT_PREFS);
  for (const k of TOPICS) if (patch[k]) Object.assign(cur[k], patch[k]);
  const at = d.now();
  await store.put(a.id, cur, at);
  return view(cur, at);
}
