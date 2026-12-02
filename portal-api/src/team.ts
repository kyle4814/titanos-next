// Team members and roles. An owner records who is on the team and what role they hold. Nothing here sends email or enforces a role
// on any other page: an invite returns a link the owner copies and passes on themselves. Every query is scoped to the account.
import type { D1Like } from "./env.ts";
import { HttpError } from "./util.ts";
import type { Deps } from "./service.ts";
import type { Account } from "./store.ts";
import { json } from "./http.ts";
import { normaliseEmail, randomToken, sha256Hex } from "./util.ts";

export const ROLES = ["owner", "admin", "viewer"] as const;
export const INVITE_ROLES = ["admin", "viewer"] as const;
export type Role = (typeof ROLES)[number];
export type MemberStatus = "invited" | "active" | "revoked";
export const MAX_MEMBERS = 10;   // people on the team including the owner

export interface TeamRow { id: string; accountId: string; email: string; role: Role; status: MemberStatus; createdAt: number }
export interface TeamStore {
  list(accountId: string): Promise<TeamRow[]>;
  get(accountId: string, id: string): Promise<TeamRow | null>;
  findLive(accountId: string, email: string): Promise<TeamRow | null>;
  countLive(accountId: string): Promise<number>;
  insert(row: TeamRow, tokenHash: string): Promise<boolean>;   // false = a live row for the same email exists
  setRole(accountId: string, id: string, role: Role): Promise<void>;
  revoke(accountId: string, id: string): Promise<void>;
}
export interface TeamDeps { store: TeamStore }

type Raw = { id: string; account_id: string; email: string; role: Role; status: MemberStatus; created_at: number };
const fromRaw = (r: Raw): TeamRow => ({ id: r.id, accountId: r.account_id, email: r.email, role: r.role, status: r.status, createdAt: r.created_at });
const COLS = "id, account_id, email, role, status, created_at";

export class D1TeamStore implements TeamStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }
  async list(accountId: string) { return (await this.db.prepare(`SELECT ${COLS} FROM team_members WHERE account_id = ? ORDER BY created_at, id`).bind(accountId).all<Raw>()).results.map(fromRaw); }
  async get(accountId: string, id: string) { const r = await this.db.prepare(`SELECT ${COLS} FROM team_members WHERE account_id = ? AND id = ?`).bind(accountId, id).first<Raw>(); return r ? fromRaw(r) : null; }
  async findLive(accountId: string, email: string) { const r = await this.db.prepare(`SELECT ${COLS} FROM team_members WHERE account_id = ? AND email = ? AND status <> 'revoked'`).bind(accountId, email).first<Raw>(); return r ? fromRaw(r) : null; }
  async countLive(accountId: string) { return Number((await this.db.prepare("SELECT COUNT(*) AS n FROM team_members WHERE account_id = ? AND status <> 'revoked'").bind(accountId).first<{ n: number }>())?.n ?? 0); }
  async insert(b: TeamRow, tokenHash: string) {
    const r = (await this.db.prepare("INSERT OR IGNORE INTO team_members (id, account_id, email, role, status, invite_token_hash, created_at) VALUES (?, ?, ?, ?, 'invited', ?, ?)")
      .bind(b.id, b.accountId, b.email, b.role, tokenHash, b.createdAt).run()) as { meta?: { changes?: number } };
    return (r.meta?.changes ?? 0) === 1;
  }
  async setRole(accountId: string, id: string, role: Role) { await this.db.prepare("UPDATE team_members SET role = ? WHERE account_id = ? AND id = ?").bind(role, accountId, id).run(); }
  async revoke(accountId: string, id: string) { await this.db.prepare("UPDATE team_members SET status = 'revoked' WHERE account_id = ? AND id = ?").bind(accountId, id).run(); }
}

const store = (d: Deps): TeamStore => { if (!d.team) throw new HttpError(503, "team_unavailable"); return d.team.store; };
const view = (r: TeamRow) => ({ id: r.id, email: r.email, role: r.role, status: r.status, createdAt: r.createdAt });
const ownerView = (a: Account) => ({ id: "owner", email: a.email, role: "owner" as const, status: "active" as const, createdAt: null });

export async function listTeam(d: Deps, a: Account) {
  const rows = (await store(d).list(a.id)).filter((r) => r.status !== "revoked");
  return { members: [ownerView(a), ...rows.map(view)], max: MAX_MEMBERS, enforced: false };
}

export async function invite(d: Deps, a: Account, b: Record<string, unknown>) {
  const s = store(d);
  const email = normaliseEmail(b.email);
  if (!email) throw new HttpError(400, "invalid_email");
  if (typeof b.role !== "string" || !(INVITE_ROLES as readonly string[]).includes(b.role)) throw new HttpError(400, "invalid_role");
  if (email === a.email.trim().toLowerCase()) throw new HttpError(400, "already_owner");
  const existing = await s.findLive(a.id, email);
  if (existing) return { duplicate: true, member: view(existing) };
  if ((await s.countLive(a.id)) + 1 >= MAX_MEMBERS) throw new HttpError(429, "team_full");   // +1 for the owner
  const token = randomToken("tm", 24);
  const row: TeamRow = { id: randomToken("mem", 12), accountId: a.id, email, role: b.role as Role, status: "invited", createdAt: d.now() };
  if (!(await s.insert(row, await sha256Hex(token)))) { const again = await s.findLive(a.id, email); if (again) return { duplicate: true, member: view(again) }; throw new HttpError(409, "state_conflict_retry"); }
  // No email is sent. The link is shown once; accepting an invite is not built yet, so it records the invite only.
  return { duplicate: false, member: view(row), inviteLink: `${d.siteOrigin}/app/login#team=${token}`, emailSent: false };
}

export async function changeRole(d: Deps, a: Account, b: Record<string, unknown>) {
  const s = store(d);
  if (typeof b.id !== "string" || !b.id) throw new HttpError(400, "invalid_member");
  if (typeof b.role !== "string" || !(INVITE_ROLES as readonly string[]).includes(b.role)) throw new HttpError(400, "invalid_role");
  const row = await s.get(a.id, b.id);
  if (!row) throw new HttpError(404, "not_found");
  if (row.status === "revoked") throw new HttpError(409, "member_revoked");
  if (row.role !== b.role) await s.setRole(a.id, row.id, b.role as Role);
  return { member: view({ ...row, role: b.role as Role }) };
}

export async function revokeMember(d: Deps, a: Account, id: unknown) {
  const s = store(d);
  if (typeof id !== "string" || !id) throw new HttpError(400, "invalid_member");
  const row = await s.get(a.id, id);
  if (!row) throw new HttpError(404, "not_found");
  if (row.role === "owner") throw new HttpError(400, "cannot_revoke_owner");
  if (row.status !== "revoked") await s.revoke(a.id, row.id);
  return { member: view({ ...row, status: "revoked" }) };
}

// GET /app/team lists, POST /app/team invites ({email, role}) or changes a role ({id, role}), DELETE /app/team/:id revokes.
export async function teamRoute(d: Deps, a: Account, m: string, id: string | undefined, body: () => Promise<Record<string, unknown>>): Promise<Response> {
  if (!id && m === "GET") return json(await listTeam(d, a));
  if (!id && m === "POST") { const b = await body(); if (typeof b.id === "string") return json(await changeRole(d, a, b)); const r = await invite(d, a, b); return json(r, r.duplicate ? 200 : 201); }
  if (id && m === "DELETE") return json(await revokeMember(d, a, id));
  return json({ error: "method_not_allowed" }, 405);
}
