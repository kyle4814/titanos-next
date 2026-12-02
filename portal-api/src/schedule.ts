// Scheduled re-scan settings (saas-13). Stores the owner's CHOICE per verified domain: off, daily (monitor plan only) or weekly.
// Nothing here runs a scan. The daily monitor cron (owner/cron.ts) is unchanged and does not read this table yet.
import { HttpError } from "./util.ts";
import type { Deps } from "./service.ts";
import type { Account } from "./store.ts";
import type { D1Like } from "./env.ts";
import { monitorEntitled } from "./owner/service.ts";

export const CADENCES = ["off", "daily", "weekly"] as const;
export type Cadence = (typeof CADENCES)[number];
export const CADENCE_MS: Record<Exclude<Cadence, "off">, number> = { daily: 86_400_000, weekly: 7 * 86_400_000 };

export interface ScheduleRow { domainId: string; accountId: string; cadence: Cadence; updatedAt: number }
export interface ScheduleStore {
  get(domainId: string): Promise<ScheduleRow | null>;
  listFor(accountId: string): Promise<ScheduleRow[]>;
  put(row: ScheduleRow): Promise<void>;
}
export interface ScheduleDeps { store: ScheduleStore }

type Raw = { domain_id: string; account_id: string; cadence: Cadence; updated_at: number };
const fromRaw = (r: Raw): ScheduleRow => ({ domainId: r.domain_id, accountId: r.account_id, cadence: r.cadence, updatedAt: r.updated_at });

export class D1ScheduleStore implements ScheduleStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }
  async get(domainId: string) { const r = await this.db.prepare("SELECT * FROM scan_schedule WHERE domain_id = ?").bind(domainId).first<Raw>(); return r ? fromRaw(r) : null; }
  async listFor(accountId: string) { return (await this.db.prepare("SELECT * FROM scan_schedule WHERE account_id = ? ORDER BY domain_id").bind(accountId).all<Raw>()).results.map(fromRaw); }
  async put(r: ScheduleRow) {
    await this.db.prepare("INSERT INTO scan_schedule (domain_id, account_id, cadence, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(domain_id) DO UPDATE SET cadence = excluded.cadence, updated_at = excluded.updated_at WHERE scan_schedule.account_id = excluded.account_id")
      .bind(r.domainId, r.accountId, r.cadence, r.updatedAt).run();
  }
}
export class MemoryScheduleStore implements ScheduleStore {
  rows = new Map<string, ScheduleRow>();
  async get(id: string) { return this.rows.get(id) ?? null; }
  async listFor(accountId: string) { return [...this.rows.values()].filter((r) => r.accountId === accountId).sort((x, y) => x.domainId.localeCompare(y.domainId)); }
  async put(r: ScheduleRow) { const cur = this.rows.get(r.domainId); if (cur && cur.accountId !== r.accountId) return; this.rows.set(r.domainId, { ...r }); }
}

export const isCadence = (v: unknown): v is Cadence => typeof v === "string" && (CADENCES as readonly string[]).includes(v);

async function view(d: Deps, a: Account, row: { id: string; domain: string }, saved: ScheduleRow | null) {
  const entitled = await monitorEntitled(d, a, row.domain);
  const st = d.owner ? await d.owner.store.get(row.id) : null;
  const lastScanAt = st?.lastScan?.at ?? null;
  const cadence: Cadence = saved?.cadence ?? "off";
  // Planned time for a chosen cadence: last scan plus one interval. It is a plan, not a promise: the scheduler that acts on it is not switched on.
  const nextPlannedAt = cadence === "off" ? null : (lastScanAt ?? d.now()) + CADENCE_MS[cadence];
  // The one real schedule today: the monitor cron, which only exists for a paid monitor subscription.
  const monitorNextAt = entitled && st?.monitor.active ? (st.monitor.nextScanAt ?? null) : null;
  return { domainId: row.id, domain: row.domain, cadence, updatedAt: saved?.updatedAt ?? null, monitorEntitled: entitled, dailyAllowed: entitled, lastScanAt, nextPlannedAt, monitorNextAt };
}

export async function getSchedules(d: Deps, a: Account) {
  if (!d.schedule) throw new HttpError(503, "schedule_unavailable");
  const saved = new Map((await d.schedule.store.listFor(a.id)).map((r) => [r.domainId, r]));
  const out = [];
  for (const row of (await d.store.domainsFor(a.id)).filter((x) => x.verifiedAt)) out.push(await view(d, a, row, saved.get(row.id) ?? null));
  return { cadences: [...CADENCES], schedules: out };
}

export async function putSchedule(d: Deps, a: Account, b: Record<string, unknown>) {
  if (!d.schedule) throw new HttpError(503, "schedule_unavailable");
  const domainId = typeof b.domainId === "string" ? b.domainId : "";
  if (!domainId) throw new HttpError(400, "domain_required");
  if (!isCadence(b.cadence)) throw new HttpError(400, "bad_cadence");
  const row = await d.store.domainById(domainId);
  if (!row || row.accountId !== a.id) throw new HttpError(404, "not_found");   // another account's domain looks the same as a missing one
  if (!row.verifiedAt) throw new HttpError(403, "domain_not_verified");
  if (b.cadence === "daily" && !(await monitorEntitled(d, a, row.domain))) throw new HttpError(402, "monitor_plan_required");
  const saved: ScheduleRow = { domainId: row.id, accountId: a.id, cadence: b.cadence, updatedAt: d.now() };
  await d.schedule.store.put(saved);
  return { schedule: await view(d, a, row, saved) };
}
