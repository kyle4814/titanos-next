// Hire requests: an owner asks TITANOS to do a fix for them. Stored, and Kyle is alerted through the same Telegram notifier the booking
// door uses. Nothing here prices, charges or touches the owner's domain. No notifier configured = stored only, and the response says so.
import type { D1Like } from "../env.ts";

export interface HireRow { id: string; accountId: string; domainId: string; domain: string; check: string; note: string; status: "open" | "closed"; createdAt: number; notifiedAt: number | null }
export interface HireStore {
  insert(row: HireRow): Promise<boolean>;                       // false = an open request for the same (account, domain, check) already exists
  findOpen(accountId: string, domainId: string, check: string): Promise<HireRow | null>;
  countOpen(accountId: string): Promise<number>;
  listFor(accountId: string, limit: number): Promise<HireRow[]>;
  markNotified(id: string, at: number): Promise<void>;
}
export interface HireDeps { store: HireStore; notify?: (text: string) => Promise<void>; log?: (line: string) => void }

type Raw = { id: string; account_id: string; domain_id: string; domain: string; check_code: string; note: string; status: "open" | "closed"; created_at: number; notified_at: number | null };
const fromRaw = (r: Raw): HireRow => ({ id: r.id, accountId: r.account_id, domainId: r.domain_id, domain: r.domain, check: r.check_code, note: r.note, status: r.status, createdAt: r.created_at, notifiedAt: r.notified_at });

export class D1HireStore implements HireStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }
  async insert(b: HireRow) {
    const r = (await this.db.prepare("INSERT OR IGNORE INTO hire_requests (id, account_id, domain_id, domain, check_code, note, status, created_at, notified_at) VALUES (?, ?, ?, ?, ?, ?, 'open', ?, NULL)")
      .bind(b.id, b.accountId, b.domainId, b.domain, b.check, b.note, b.createdAt).run()) as { meta?: { changes?: number } };
    return (r.meta?.changes ?? 0) === 1;
  }
  async findOpen(accountId: string, domainId: string, check: string) {
    const r = await this.db.prepare("SELECT * FROM hire_requests WHERE account_id = ? AND domain_id = ? AND check_code = ? AND status = 'open'").bind(accountId, domainId, check).first<Raw>();
    return r ? fromRaw(r) : null;
  }
  async countOpen(accountId: string) { return Number((await this.db.prepare("SELECT COUNT(*) AS n FROM hire_requests WHERE account_id = ? AND status = 'open'").bind(accountId).first<{ n: number }>())?.n ?? 0); }
  async listFor(accountId: string, limit: number) {
    return (await this.db.prepare("SELECT * FROM hire_requests WHERE account_id = ? ORDER BY created_at DESC, id LIMIT ?").bind(accountId, limit).all<Raw>()).results.map(fromRaw);
  }
  async markNotified(id: string, at: number) { await this.db.prepare("UPDATE hire_requests SET notified_at = ? WHERE id = ?").bind(at, id).run(); }
}

// Plain text on purpose: nothing an owner types can be read as markup by Telegram.
export function hireAlertText(row: HireRow, email: string): string {
  const one = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1) + "..." : s);
  return ["New hire request (owner dashboard)", `Domain: ${row.domain}`, `Fix: ${row.check || "whole domain"}`, `Email: ${one(email, 200)}`, "Note:", one(row.note || "none", 1000)].join("\n");
}

// In-memory reference store (tests and the route fuzz). Same contract as D1HireStore, including the one-open-per-(account, domain, check) rule.
export class MemoryHireStore implements HireStore {
  rows = new Map<string, HireRow>();
  async insert(b: HireRow) { if (await this.findOpen(b.accountId, b.domainId, b.check)) return false; this.rows.set(b.id, { ...b, status: "open", notifiedAt: null }); return true; }
  async findOpen(accountId: string, domainId: string, check: string) { return [...this.rows.values()].find((r) => r.accountId === accountId && r.domainId === domainId && r.check === check && r.status === "open") ?? null; }
  async countOpen(accountId: string) { return [...this.rows.values()].filter((r) => r.accountId === accountId && r.status === "open").length; }
  async listFor(accountId: string, limit: number) { return [...this.rows.values()].filter((r) => r.accountId === accountId).sort((x, y) => y.createdAt - x.createdAt || x.id.localeCompare(y.id)).slice(0, limit); }
  async markNotified(id: string, at: number) { const r = this.rows.get(id); if (r) r.notifiedAt = at; }
}
