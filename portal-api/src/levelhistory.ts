// Business Level history: GET /app/domains/:id/level-history. The level is only known now, so each read records at most one snapshot for the
// UTC day (an idempotent upsert) and returns the series so far. Nothing is back-filled. No scan runs here, no network call, no model call.
import { HttpError } from "./util.ts";
import type { Deps } from "./service.ts";
import type { Account } from "./store.ts";
import type { D1Like } from "./env.ts";
import { loadOrInit, type Ctx } from "./owner/engine.ts";

export interface LevelSnap { day: string; level: number; grade: string | null; score: number | null }
export interface LevelStore {
  record(domainId: string, snap: LevelSnap, at: number): Promise<void>;   // upsert on (domain_id, day)
  series(domainId: string): Promise<LevelSnap[]>;                          // oldest first
}
export interface LevelDeps { store: LevelStore }

type Raw = { day: string; level: number; grade: string | null; score: number | null };
export class D1LevelStore implements LevelStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }
  async record(domainId: string, s: LevelSnap, at: number) {
    await this.db.prepare("INSERT INTO level_snapshots (domain_id, day, level, grade, score, recorded_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(domain_id, day) DO UPDATE SET level = excluded.level, grade = excluded.grade, score = excluded.score, recorded_at = excluded.recorded_at")
      .bind(domainId, s.day, s.level, s.grade, s.score, at).run();
  }
  async series(domainId: string) {
    return (await this.db.prepare("SELECT day, level, grade, score FROM level_snapshots WHERE domain_id = ? ORDER BY day ASC").bind(domainId).all<Raw>()).results
      .map((r) => ({ day: r.day, level: Number(r.level), grade: r.grade, score: r.score === null ? null : Number(r.score) }));
  }
}

export const dayOf = (ms: number): string => new Date(ms).toISOString().slice(0, 10);

export async function levelHistory(d: Deps, a: Account, id: string) {
  if (!d.levels) throw new HttpError(503, "level_history_unavailable");
  if (!d.owner) throw new HttpError(503, "owner_seat_unavailable");
  const row = await d.store.domainById(id);
  if (!row || row.accountId !== a.id) throw new HttpError(404, "not_found");
  if (!row.verifiedAt) throw new HttpError(403, "domain_not_verified");
  const c: Ctx = { store: d.owner.store, doh: d.owner.doh, zones: d.owner.zones, now: d.now };
  const s = (await c.store.get(row.id)) ?? (await loadOrInit(c, row.id, row.domain, a.id, true));
  const now = d.now();
  const current: LevelSnap = { day: dayOf(now), level: s.level, grade: s.lastScan?.grade ?? null, score: s.lastScan?.score ?? null };
  await d.levels.store.record(row.id, current, now);
  const points = await d.levels.store.series(row.id);
  return { domainId: row.id, domain: row.domain, levelName: s.levelName, current, firstDay: points[0]?.day ?? null, points };
}
