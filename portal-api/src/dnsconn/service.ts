// DNS connector service (lane dns): connect a Cloudflare token, grant consent per domain, plan, apply, undo. Session-authenticated only: an API
// key (tk_) never reaches this code, so a key can never grant consent. The owner's token is sealed at rest and opened only inside one request.
import { HttpError, type Deps } from "../service.ts";
import type { Account } from "../store.ts";
import type { D1Like } from "../env.ts";
import { openSecret, sealSecret, SealError, type SealKeyring } from "../enterprise/seal.ts";
import { applyEdits, planFor, revertEdits, type Edit, type Plan } from "../owner/autofix.ts";
import { runScan, type Status } from "../../../lib/guestscan/scan.ts";
import * as own from "../owner/service.ts";
import { randomToken, sha256Hex } from "../util.ts";
import { CfError, CloudflareClient, CloudflareZone } from "./cloudflare.ts";
import { type RuleType, ConsentRefused, CONSENT_DAYS, MAX_CHANGES_PER_APPLY, APPLY_COOLDOWN_MS, allowedFor, consentHash, consentLive, consentText, guardedWriter, isAllowed } from "./consent.ts";
import { DnsStore, type ChangeRow, type Conn, type ConsentRow } from "./store.ts";

export interface DnsConnDeps { db: D1Like; seal?: SealKeyring; fetch?: typeof fetch }
export const MAX_CONNECTIONS = 5;
const DAY = 86_400_000;
const CHECKS = new Set(["SPF", "DMARC"]);   // the only checks with an automatic DNS plan; DKIM, MX, DNSSEC stay guided steps

const store = (d: Deps) => { if (!d.dnsconn) throw new HttpError(503, "dns_connector_unavailable"); return new DnsStore(d.dnsconn.db); };
const aad = (accountId: string, connId: string) => `${accountId}|dns|${connId}`;
const sev = (s: Status) => ({ PASS: 0, WARN: 1, UNKNOWN: 1, FAIL: 2 }[s]);
const present = (c: Conn) => ({ id: c.id, provider: c.provider, status: c.status, verified_at: c.verifiedAt ?? null, created_at: c.createdAt });

async function ownedDomain(d: Deps, a: Account, id: string) {
  const row = await d.store.domainById(id);
  if (!row || row.accountId !== a.id) throw new HttpError(404, "not_found");
  if (!row.verifiedAt) throw new HttpError(403, "domain_not_verified");
  return row;
}
async function clientFor(d: Deps, a: Account, c: Conn): Promise<CloudflareClient> {
  const ring = d.dnsconn?.seal; if (!ring) throw new HttpError(503, "seal_keys_unavailable");
  if (c.status === "deleted" || !c.tokenSealed) throw new HttpError(409, "connection_deleted");
  let token: string;
  try { token = await openSecret(ring, c.tokenSealed, aad(a.id, c.id)); } catch (e) { if (e instanceof SealError) throw new HttpError(500, "token_unreadable"); throw e; }
  return new CloudflareClient(token, d.dnsconn?.fetch ?? fetch);
}
// Provider errors become plain answers; none of them carries the token or the provider's raw text.
async function guardCf<T>(d: Deps, a: Account, c: Conn, fn: () => Promise<T>): Promise<T> {
  try { return await fn(); } catch (e) {
    if (e instanceof CfError) {
      if (e.code === "token_rejected") { await store(d).setConnStatus(a.id, c.id, "invalid"); throw new HttpError(422, "token_rejected"); }
      throw new HttpError(502, e.code);
    }
    if (e instanceof ConsentRefused) throw new HttpError(403, e.code);
    throw e;
  }
}

// ---- connections ----
export async function createConnection(d: Deps, a: Account, b: Record<string, unknown>) {
  const st = store(d);
  if (b.provider !== "cloudflare") throw new HttpError(400, "unsupported_provider");
  const token = typeof b.token === "string" ? b.token.trim() : "";
  if (!/^[A-Za-z0-9_-]{20,80}$/.test(token)) throw new HttpError(400, "invalid_token_format");
  const ring = d.dnsconn!.seal; if (!ring) throw new HttpError(503, "seal_keys_unavailable");
  if ((await st.countConns(a.id)) >= MAX_CONNECTIONS) throw new HttpError(409, "too_many_connections");
  let active = false;
  try { active = await new CloudflareClient(token, d.dnsconn!.fetch ?? fetch).verifyToken(); } catch (e) {
    if (e instanceof CfError && e.code === "token_rejected") throw new HttpError(422, "token_rejected");
    throw new HttpError(502, e instanceof CfError ? e.code : "cloudflare_unreachable");
  }
  if (!active) throw new HttpError(422, "token_not_active");
  const id = randomToken("dnc", 8), now = d.now();
  let sealed: string;
  try { sealed = await sealSecret(ring, token, aad(a.id, id)); } catch { throw new HttpError(503, "seal_keys_unavailable"); }
  const c: Conn = { id, accountId: a.id, provider: "cloudflare", tokenSealed: sealed, status: "active", verifiedAt: now, createdAt: now };
  await st.putConn(c);
  return present(c);
}
export async function listConnections(d: Deps, a: Account) { return { connections: (await store(d).conns(a.id)).map(present) }; }
export async function deleteConnection(d: Deps, a: Account, id: string) {
  const st = store(d); const c = await st.conn(a.id, id);
  if (!c || c.status === "deleted") throw new HttpError(404, "not_found");
  await st.revokeConsents(a.id, d.now(), { connectionId: id });
  await st.purgeConn(a.id, id);
  return { ok: true, token_erased: true };
}

// ---- consent ----
export async function getConsent(d: Deps, a: Account, domainId: string, mx: boolean) {
  const row = await ownedDomain(d, a, domainId); const st = store(d);
  const cur = await st.latestConsent(a.id, domainId);
  const allowed = allowedFor(row.domain, mx);
  return {
    domain: row.domain, text: consentText(row.domain, allowed), text_sha256: await consentHash(row.domain, allowed), allowed,
    consent: cur ? { id: cur.id, connection_id: cur.connectionId, live: consentLive(cur, d.now()), allowed: cur.allowed, granted_at: cur.grantedAt, expires_at: cur.expiresAt, revoked_at: cur.revokedAt ?? null } : null,
  };
}
export async function grantConsent(d: Deps, a: Account, domainId: string, b: Record<string, unknown>) {
  const row = await ownedDomain(d, a, domainId); const st = store(d);
  const conn = typeof b.connection_id === "string" ? await st.conn(a.id, b.connection_id) : undefined;
  if (!conn || conn.status !== "active") throw new HttpError(404, "connection_not_found");
  const allowed = allowedFor(row.domain, b.mx === true);
  if (b.consent_sha256 !== (await consentHash(row.domain, allowed))) throw new HttpError(409, "consent_text_mismatch");   // the owner must have been shown this exact text
  const zone = await guardCf(d, a, conn, async () => (await clientFor(d, a, conn)).zoneIdFor(row.domain));
  if (!zone) throw new HttpError(422, "zone_not_found");
  const now = d.now();
  await st.revokeConsents(a.id, now, { domainId });   // one live consent per domain
  const c: ConsentRow = { id: randomToken("dcs", 8), accountId: a.id, domainId, connectionId: conn.id, allowed, consentSha256: await consentHash(row.domain, allowed), grantedAt: now, expiresAt: now + CONSENT_DAYS * DAY };
  await st.putConsent(c);
  return { consent_id: c.id, connection_id: conn.id, allowed, granted_at: c.grantedAt, expires_at: c.expiresAt };
}
export async function revokeConsent(d: Deps, a: Account, domainId: string) {
  await ownedDomain(d, a, domainId);
  await store(d).revokeConsents(a.id, d.now(), { domainId });
  return { ok: true };
}

// ---- plan, apply, undo ----
interface Ready { row: { id: string; domain: string }; consent: ConsentRow; conn: Conn; zone: ReturnType<typeof guardedWriter> }
async function ready(d: Deps, a: Account, domainId: string): Promise<Ready> {
  const row = await ownedDomain(d, a, domainId); const st = store(d);
  const consent = await st.latestConsent(a.id, domainId);
  if (!consent || !consentLive(consent, d.now())) throw new HttpError(403, "consent_not_live");
  const conn = await st.conn(a.id, consent.connectionId);
  if (!conn || conn.status !== "active") throw new HttpError(409, "connection_not_active");
  const zone = await guardCf(d, a, conn, async () => {
    const cf = await clientFor(d, a, conn); const zid = await cf.zoneIdFor(row.domain);
    if (!zid) throw new HttpError(422, "zone_not_found");
    return guardedWriter(new CloudflareZone(cf, zid), consent, d.now);
  });
  return { row, consent, conn, zone };
}
async function buildPlan(d: Deps, a: Account, r: Ready, check: unknown): Promise<{ plan: Plan; hash: string }> {
  if (typeof check !== "string" || !CHECKS.has(check)) throw new HttpError(400, "unsupported_check");
  const plan = await guardCf(d, a, r.conn, () => planFor(check, r.row.domain, r.zone));
  if (plan.auto) {
    if (!plan.edits.length) throw new HttpError(422, "nothing_to_change");
    if (plan.edits.length > MAX_CHANGES_PER_APPLY) throw new HttpError(422, "too_many_changes");
    for (const e of plan.edits) if (e.kind === "ds" || !isAllowed(r.consent.allowed, e.name, e.kind)) throw new HttpError(403, "name_not_consented");
  }
  return { plan, hash: await sha256Hex(JSON.stringify({ d: r.row.domain, c: r.conn.id, k: check, e: plan.edits })) };
}
const view = (plan: Plan, hash: string) => ({ plan_hash: hash, check: plan.check, auto: plan.auto, summary: plan.summary, reason: plan.reason ?? null, edits: plan.edits.map((e) => ({ name: e.name, kind: e.kind, before: e.before, after: e.after })) });

export async function planChange(d: Deps, a: Account, domainId: string, b: Record<string, unknown>) {
  const r = await ready(d, a, domainId); const { plan, hash } = await buildPlan(d, a, r, b.check);
  return { dry_run: true, ...view(plan, hash) };
}
export async function applyChange(d: Deps, a: Account, domainId: string, b: Record<string, unknown>) {
  const r = await ready(d, a, domainId); const st = store(d);
  const { plan, hash } = await buildPlan(d, a, r, b.check);
  if (!plan.auto) throw new HttpError(422, "guided_only");
  if (b.plan_hash !== hash) throw new HttpError(409, "plan_changed");   // the zone moved since the owner saw the plan: show it again
  if (b.dry_run !== false) return { dry_run: true, ...view(plan, hash) };   // dry run is the default; a write needs dry_run:false AND confirm:true
  if (b.confirm !== true) throw new HttpError(400, "confirm_required");
  if (!d.owner) throw new HttpError(503, "owner_seat_unavailable");
  const last = await st.lastAppliedAt(a.id, domainId);
  if (last !== undefined && d.now() - last < APPLY_COOLDOWN_MS) throw new HttpError(429, "apply_cooldown");
  const check = b.check as string, now = d.now;
  const before = await runScan(r.row.domain, d.owner.doh(r.row.domain), now);
  const log = async (result: ChangeRow["result"]) => {
    const row: ChangeRow = { id: randomToken("dch", 8), accountId: a.id, domainId, connectionId: r.conn.id, consentId: r.consent.id, check, planHash: hash, before: plan.edits.map((e) => ({ name: e.name, kind: e.kind, values: e.before })), after: plan.edits.map((e) => ({ name: e.name, kind: e.kind, values: e.after })), appliedAt: now(), result };
    await st.putChange(row); return row;
  };
  try { await applyEdits(r.zone, plan.edits); } catch (e) {
    try { await revertEdits(r.zone, plan.edits); } catch { /* the failed row below carries the exact before records */ }
    await log("failed");
    throw new HttpError(502, e instanceof CfError || e instanceof ConsentRefused ? `apply_failed:${e.code}` : "apply_failed");
  }
  const after = await runScan(r.row.domain, d.owner.doh(r.row.domain), now);
  const b0 = before.findings.find((x) => x.check === check)?.status ?? "UNKNOWN", a0 = after.findings.find((x) => x.check === check)?.status ?? "UNKNOWN";
  const collateral = before.findings.filter((x) => x.status === "PASS" && after.findings.find((y) => y.check === x.check)?.status !== "PASS").map((x) => x.check);
  // Roll back on damage: a check that passed now fails, or the target got worse. "No change yet" is kept and reported as pending, because public resolvers
  // can serve the old record until its TTL ends; the zone itself was already read back and confirmed inside setTxt.
  if (collateral.length || sev(a0) > sev(b0)) {
    await revertEdits(r.zone, plan.edits);
    const row = await log("rolled_back");
    return { ok: false, result: "rolled_back", change_id: row.id, reason: collateral.length ? `it would break ${collateral.join(", ")}` : `${check} got worse (${b0} to ${a0})`, check_before: b0, check_after: a0 };
  }
  const row = await log("applied");
  try { await own.scan(d, a, domainId); } catch { /* the seat's own re-scan is best effort: the proof above already ran */ }
  return { ok: true, result: "applied", change_id: row.id, proven: a0 === "PASS", proof: a0 === "PASS" ? "re-scan shows PASS" : "pending: your zone holds the new record, public resolvers may take until the old record's TTL ends to show it; re-scan shortly", check_before: b0, check_after: a0, edits: view(plan, hash).edits, undo: `/domains/${domainId}/dns/changes/${row.id}/undo` };
}
export async function listChanges(d: Deps, a: Account, domainId: string) {
  await ownedDomain(d, a, domainId);
  return { changes: (await store(d).changes(a.id, domainId)).map((c) => ({ id: c.id, check: c.check, result: c.result, plan_hash: c.planHash, before: c.before, after: c.after, applied_at: c.appliedAt, reverted_at: c.revertedAt ?? null })) };
}
export async function undoChange(d: Deps, a: Account, domainId: string, changeId: string) {
  const st = store(d); const ch = await st.change(a.id, domainId, changeId);
  if (!ch) throw new HttpError(404, "not_found");
  if (ch.result !== "applied") throw new HttpError(409, "already_reverted_or_not_applied");
  const r = await ready(d, a, domainId);   // undo needs the same live consent and the connection's token: revoking erases the token, so it cannot write
  const rec = (v: unknown) => v as { name: string; kind: RuleType; values: string[] }[];
  const edits: Edit[] = rec(ch.before).map((x, i) => ({ name: x.name, kind: x.kind, before: x.values, after: rec(ch.after)[i].values }));
  const norm = (x: string[]) => JSON.stringify([...x].sort());
  const same = await guardCf(d, a, r.conn, async () => {   // never clobber a later edit: the zone must still hold exactly what we wrote
    for (const e of edits) { const now = norm(e.kind === "txt" ? await r.zone.getTxt(e.name) : await r.zone.getMx(e.name)); if (now !== norm(e.after) && now !== norm(e.before)) return false; }
    return true;
  });
  if (!same) throw new HttpError(409, "zone_changed_since");
  await guardCf(d, a, r.conn, () => revertEdits(r.zone, edits));
  await st.markReverted(a.id, changeId, d.now());
  try { await own.scan(d, a, domainId); } catch { /* best effort */ }
  return { ok: true, result: "reverted", change_id: changeId, restored: edits.map((e) => ({ name: e.name, kind: e.kind, values: e.before })) };
}
