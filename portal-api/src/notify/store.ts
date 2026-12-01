// Notifier stores: an in-memory one (tests, previews) and the D1 one over migrations/0031_notifiers.sql. Every channel query carries account_id
// in its WHERE clause (tenant isolation); channelById / channelByConfirm / channelByUnsub are the only unscoped reads and exist for the tick
// and the two token links, where the caller proves the account by token or by the outbox row.
import type { D1Like } from "../env.ts";
import type { ChannelRow, NotifyStore, OutboxRow, OutboxState } from "./types.ts";

type Patch = Parameters<NotifyStore["updateChannel"]>[2];

export class MemoryNotifyStore implements NotifyStore {
  channels = new Map<string, ChannelRow>(); outbox = new Map<string, OutboxRow>();
  async countChannels(a: string) { return [...this.channels.values()].filter((c) => c.accountId === a).length; }
  async insertChannel(c: ChannelRow) { this.channels.set(c.id, structuredClone(c)); }
  async channelsFor(a: string) { return [...this.channels.values()].filter((c) => c.accountId === a).sort((x, y) => x.createdAt - y.createdAt).map((c) => structuredClone(c)); }
  async getChannel(a: string, id: string) { const c = this.channels.get(id); return c && c.accountId === a ? structuredClone(c) : null; }
  async channelById(id: string) { const c = this.channels.get(id); return c ? structuredClone(c) : null; }
  async updateChannel(a: string, id: string, p: Patch, now: number) {
    const c = this.channels.get(id); if (!c || c.accountId !== a) return false;
    Object.assign(c, structuredClone(p), { updatedAt: now }); return true;
  }
  async deleteChannel(a: string, id: string) {
    const c = this.channels.get(id); if (!c || c.accountId !== a) return false;
    this.channels.delete(id); for (const [k, o] of this.outbox) if (o.channelId === id) this.outbox.delete(k); return true;
  }
  async channelByConfirm(h: string) { const c = [...this.channels.values()].find((x) => x.confirmHash === h); return c ? structuredClone(c) : null; }
  async channelByUnsub(h: string) { const c = [...this.channels.values()].find((x) => x.unsubHash === h); return c ? structuredClone(c) : null; }
  async setUnsub(a: string, id: string, h: string) { const c = this.channels.get(id); if (c && c.accountId === a) c.unsubHash = h; }
  async insertOutbox(o: OutboxRow) {
    for (const x of this.outbox.values()) if (x.channelId === o.channelId && x.dedupe === o.dedupe) return false;
    this.outbox.set(o.id, structuredClone(o)); return true;
  }
  async countSince(ch: string, since: number) { return [...this.outbox.values()].filter((o) => o.channelId === ch && o.createdAt >= since && (o.state === "pending" || o.state === "sent")).length; }
  async claimDue(now: number, leaseMs: number, limit: number) {
    const due = [...this.outbox.values()].filter((o) => o.state === "pending" && o.nextAttemptAt <= now && (o.leaseUntil === null || o.leaseUntil < now)).sort((a, b) => a.nextAttemptAt - b.nextAttemptAt).slice(0, limit);
    for (const o of due) o.leaseUntil = now + leaseMs;
    return due.map((o) => structuredClone(o));
  }
  async held(ch: string, limit: number) { return [...this.outbox.values()].filter((o) => o.channelId === ch && o.state === "held").sort((a, b) => a.createdAt - b.createdAt).slice(0, limit).map((o) => structuredClone(o)); }
  async channelsWithHeld(limit: number) { return [...new Set([...this.outbox.values()].filter((o) => o.state === "held").map((o) => o.channelId))].slice(0, limit); }
  async markOutbox(id: string, p: Parameters<NotifyStore["markOutbox"]>[1]) {
    const o = this.outbox.get(id); if (!o) return;
    o.state = p.state; o.leaseUntil = null;
    if (p.attempt !== undefined) o.attempt = p.attempt; if (p.nextAttemptAt !== undefined) o.nextAttemptAt = p.nextAttemptAt;
    if (p.lastStatus !== undefined) o.lastStatus = p.lastStatus; if (p.lastError !== undefined) o.lastError = p.lastError; if (p.sentAt !== undefined) o.sentAt = p.sentAt;
  }
  async purgeOutbox(before: number) { let n = 0; for (const [k, o] of this.outbox) if ((o.state === "sent" || o.state === "dead") && o.createdAt < before) { this.outbox.delete(k); n++; } return n; }
}

type CRaw = { id: string; account_id: string; kind: ChannelRow["kind"]; name: string; config_sealed: string; rules: string; status: ChannelRow["status"]; confirm_hash: string | null; confirm_expires: number | null; unsub_hash: string | null; last_ok_at: number | null; last_error: string | null; last_digest_at: number | null; created_at: number; updated_at: number };
type ORaw = { id: string; account_id: string; channel_id: string; event_id: string; dedupe: string; event_json: string; state: OutboxState; attempt: number; next_attempt_at: number; lease_until: number | null; last_status: number | null; last_error: string | null; created_at: number; sent_at: number | null };
const toChannel = (r: CRaw): ChannelRow => ({ id: r.id, accountId: r.account_id, kind: r.kind, name: r.name, configSealed: r.config_sealed, rules: JSON.parse(r.rules), status: r.status, confirmHash: r.confirm_hash, confirmExpires: r.confirm_expires, unsubHash: r.unsub_hash, lastOkAt: r.last_ok_at, lastError: r.last_error, lastDigestAt: r.last_digest_at, createdAt: r.created_at, updatedAt: r.updated_at });
const toOutbox = (r: ORaw): OutboxRow => ({ id: r.id, accountId: r.account_id, channelId: r.channel_id, eventId: r.event_id, dedupe: r.dedupe, event: JSON.parse(r.event_json), state: r.state, attempt: r.attempt, nextAttemptAt: r.next_attempt_at, leaseUntil: r.lease_until, lastStatus: r.last_status, lastError: r.last_error, createdAt: r.created_at, sentAt: r.sent_at });
const COLS: Record<string, string> = { name: "name", configSealed: "config_sealed", rules: "rules", status: "status", confirmHash: "confirm_hash", confirmExpires: "confirm_expires", lastOkAt: "last_ok_at", lastError: "last_error", lastDigestAt: "last_digest_at" };

export class D1NotifyStore implements NotifyStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }
  async countChannels(a: string) { return (await this.db.prepare("SELECT COUNT(*) AS n FROM notifier_channel WHERE account_id = ?").bind(a).first<{ n: number }>())?.n ?? 0; }
  async insertChannel(c: ChannelRow) {
    await this.db.prepare("INSERT INTO notifier_channel (id, account_id, kind, name, config_sealed, rules, status, confirm_hash, confirm_expires, unsub_hash, last_ok_at, last_error, last_digest_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(c.id, c.accountId, c.kind, c.name, c.configSealed, JSON.stringify(c.rules), c.status, c.confirmHash, c.confirmExpires, c.unsubHash, c.lastOkAt, c.lastError, c.lastDigestAt, c.createdAt, c.updatedAt).run();
  }
  async channelsFor(a: string) { return (await this.db.prepare("SELECT * FROM notifier_channel WHERE account_id = ? ORDER BY created_at, id").bind(a).all<CRaw>()).results.map(toChannel); }
  async getChannel(a: string, id: string) { const r = await this.db.prepare("SELECT * FROM notifier_channel WHERE account_id = ? AND id = ?").bind(a, id).first<CRaw>(); return r ? toChannel(r) : null; }
  async channelById(id: string) { const r = await this.db.prepare("SELECT * FROM notifier_channel WHERE id = ?").bind(id).first<CRaw>(); return r ? toChannel(r) : null; }
  async updateChannel(a: string, id: string, p: Patch, now: number) {
    const sets: string[] = [], vals: unknown[] = [];
    for (const [k, v] of Object.entries(p)) { if (!COLS[k]) continue; sets.push(`${COLS[k]} = ?`); vals.push(k === "rules" ? JSON.stringify(v) : v ?? null); }
    sets.push("updated_at = ?"); vals.push(now);
    const r = (await this.db.prepare(`UPDATE notifier_channel SET ${sets.join(", ")} WHERE account_id = ? AND id = ?`).bind(...vals, a, id).run()) as { meta?: { changes?: number } };
    return (r.meta?.changes ?? 0) === 1;
  }
  async deleteChannel(a: string, id: string) {
    const own = await this.getChannel(a, id); if (!own) return false;
    await this.db.prepare("DELETE FROM notifier_outbox WHERE account_id = ? AND channel_id = ?").bind(a, id).run();
    const r = (await this.db.prepare("DELETE FROM notifier_channel WHERE account_id = ? AND id = ?").bind(a, id).run()) as { meta?: { changes?: number } };
    return (r.meta?.changes ?? 0) === 1;
  }
  async channelByConfirm(h: string) { const r = await this.db.prepare("SELECT * FROM notifier_channel WHERE confirm_hash = ?").bind(h).first<CRaw>(); return r ? toChannel(r) : null; }
  async channelByUnsub(h: string) { const r = await this.db.prepare("SELECT * FROM notifier_channel WHERE unsub_hash = ?").bind(h).first<CRaw>(); return r ? toChannel(r) : null; }
  async setUnsub(a: string, id: string, h: string) { await this.db.prepare("UPDATE notifier_channel SET unsub_hash = ? WHERE account_id = ? AND id = ?").bind(h, a, id).run(); }
  // ONE statement with INSERT OR IGNORE over UNIQUE (channel_id, dedupe): two racing emitters cannot both store the same event.
  async insertOutbox(o: OutboxRow) {
    const r = (await this.db.prepare("INSERT OR IGNORE INTO notifier_outbox (id, account_id, channel_id, event_id, dedupe, event_json, state, attempt, next_attempt_at, lease_until, last_status, last_error, created_at, sent_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(o.id, o.accountId, o.channelId, o.eventId, o.dedupe, JSON.stringify(o.event), o.state, o.attempt, o.nextAttemptAt, o.leaseUntil, o.lastStatus, o.lastError, o.createdAt, o.sentAt).run()) as { meta?: { changes?: number } };
    return (r.meta?.changes ?? 0) === 1;
  }
  async countSince(ch: string, since: number) { return (await this.db.prepare("SELECT COUNT(*) AS n FROM notifier_outbox WHERE channel_id = ? AND created_at >= ? AND state IN ('pending','sent')").bind(ch, since).first<{ n: number }>())?.n ?? 0; }
  // Lease claim: each candidate is taken with a guarded single-row UPDATE, so two ticks can never both send the same row.
  async claimDue(now: number, leaseMs: number, limit: number) {
    const cand = (await this.db.prepare("SELECT * FROM notifier_outbox WHERE state = 'pending' AND next_attempt_at <= ? AND (lease_until IS NULL OR lease_until < ?) ORDER BY next_attempt_at LIMIT ?").bind(now, now, limit).all<ORaw>()).results;
    const won: OutboxRow[] = [];
    for (const r of cand) {
      const u = (await this.db.prepare("UPDATE notifier_outbox SET lease_until = ? WHERE id = ? AND state = 'pending' AND (lease_until IS NULL OR lease_until < ?)").bind(now + leaseMs, r.id, now).run()) as { meta?: { changes?: number } };
      if ((u.meta?.changes ?? 0) === 1) won.push({ ...toOutbox(r), leaseUntil: now + leaseMs });
    }
    return won;
  }
  async held(ch: string, limit: number) { return (await this.db.prepare("SELECT * FROM notifier_outbox WHERE channel_id = ? AND state = 'held' ORDER BY created_at LIMIT ?").bind(ch, limit).all<ORaw>()).results.map(toOutbox); }
  async channelsWithHeld(limit: number) { return (await this.db.prepare("SELECT DISTINCT channel_id FROM notifier_outbox WHERE state = 'held' LIMIT ?").bind(limit).all<{ channel_id: string }>()).results.map((r) => r.channel_id); }
  async markOutbox(id: string, p: Parameters<NotifyStore["markOutbox"]>[1]) {
    const sets = ["state = ?", "lease_until = NULL"], vals: unknown[] = [p.state];
    const add = (c: string, v: unknown) => { sets.push(`${c} = ?`); vals.push(v); };
    if (p.attempt !== undefined) add("attempt", p.attempt); if (p.nextAttemptAt !== undefined) add("next_attempt_at", p.nextAttemptAt);
    if (p.lastStatus !== undefined) add("last_status", p.lastStatus); if (p.lastError !== undefined) add("last_error", p.lastError); if (p.sentAt !== undefined) add("sent_at", p.sentAt);
    await this.db.prepare(`UPDATE notifier_outbox SET ${sets.join(", ")} WHERE id = ?`).bind(...vals, id).run();
  }
  async purgeOutbox(before: number) {
    const r = (await this.db.prepare("DELETE FROM notifier_outbox WHERE state IN ('sent','dead') AND created_at < ?").bind(before).run()) as { meta?: { changes?: number } };
    return r.meta?.changes ?? 0;
  }
}
