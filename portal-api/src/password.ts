// Password accounts beside the passwordless magic link (which stays untouched: /auth/request, /auth/verify).
//   - PBKDF2-SHA256 through WebCrypto, 100000 iterations (the most a Cloudflare Worker allows), a random 16-byte salt per record,
//     constant-time compare. The cost is stored per record so it can be raised later.
//   - SIGNUP IS EMAIL-VERIFIED: POST /auth/signup stores nothing usable and mails a link; the account exists only once the link is used
//     (POST /auth/signup/confirm). That stops anyone pre-registering a password on an email they do not own.
//   - Reset tokens: random, single use, 30 minute expiry, only the SHA-256 stored. A reset or a change kills every other session.
//   - Responses never say whether an email has an account: signup, forgot and a failed login answer the same either way.
import type { D1Like } from "./env.ts";
import type { Account } from "./store.ts";
import { HttpError, normaliseEmail, randomToken, sha256Hex, timingSafeEqual } from "./util.ts";
import { SESSION_TTL_MS, LOGIN_LIMIT, LOGIN_WINDOW_MS, type Deps } from "./service.ts";

export const PBKDF2_ITERATIONS = 100_000;   // Cloudflare Workers WebCrypto refuses more than 100000
export const MIN_PASSWORD = 10, MAX_PASSWORD = 200;
export const RESET_TTL_MS = 30 * 60_000, SIGNUP_TTL_MS = 60 * 60_000;

export interface PwRecord { hash: string; salt: string; iterations: number }
export interface StoredPassword extends PwRecord { accountId: string; name?: string; updatedAt: number }
export type TokenPurpose = "signup" | "reset";
export interface PwToken { hash: string; email: string; purpose: TokenPurpose; expiresAt: number; pw?: PwRecord; name?: string }
export interface PasswordStore {
  passwordFor(accountId: string): Promise<StoredPassword | undefined>;
  setPassword(p: StoredPassword): Promise<void>;
  deletePassword(accountId: string): Promise<void>;
  putToken(t: PwToken): Promise<void>;
  /** Atomic: marks the token used and returns it, only if it matches the purpose, is unused and has not expired. */
  consumeToken(hash: string, purpose: TokenPurpose, now: number): Promise<PwToken | undefined>;
}

// ---- hashing
const enc = new TextEncoder();
const toHex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b as ArrayBuffer)].map((x) => x.toString(16).padStart(2, "0")).join("");
const fromHex = (h: string) => { const o = new Uint8Array(h.length / 2); for (let i = 0; i < o.length; i++) o[i] = parseInt(h.slice(i * 2, i * 2 + 2), 16); return o; };
async function derive(password: string, salt: Uint8Array, iterations: number): Promise<string> {
  const k = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return toHex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: salt as unknown as BufferSource, iterations }, k, 256));
}
export async function hashPassword(password: string): Promise<PwRecord> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { hash: await derive(password, salt, PBKDF2_ITERATIONS), salt: toHex(salt), iterations: PBKDF2_ITERATIONS };
}
export async function verifyPassword(password: string, rec: PwRecord): Promise<boolean> {
  if (!/^[0-9a-f]{32}$/.test(rec.salt) || !(rec.iterations >= 1)) return false;
  return timingSafeEqual(await derive(password, fromHex(rec.salt), rec.iterations), rec.hash);
}
// A real record for an account that does not exist, so a wrong-email login costs the same time as a wrong-password one.
let dummy: Promise<PwRecord> | undefined;
const dummyRecord = () => (dummy ??= hashPassword("not-a-real-password-" + "x".repeat(16)));

export function checkPassword(pw: unknown, email?: string): string {
  if (typeof pw !== "string") throw new HttpError(400, "weak_password");
  const n = [...pw].length;
  if (n < MIN_PASSWORD || n > MAX_PASSWORD) throw new HttpError(400, "weak_password");
  if (email && pw.trim().toLowerCase() === email) throw new HttpError(400, "weak_password");
  return pw;
}

// ---- stores
export class MemoryPasswordStore implements PasswordStore {
  passwords = new Map<string, StoredPassword>(); tokens = new Map<string, PwToken & { used: boolean }>();
  async passwordFor(id: string) { return this.passwords.get(id); }
  async setPassword(p: StoredPassword) { this.passwords.set(p.accountId, { ...p }); }
  async deletePassword(id: string) { this.passwords.delete(id); }
  async putToken(t: PwToken) { this.tokens.set(t.hash, { ...t, used: false }); }
  async consumeToken(hash: string, purpose: TokenPurpose, now: number) {   // no await between check and write: atomic on one thread
    const t = this.tokens.get(hash);
    if (!t || t.used || t.purpose !== purpose || t.expiresAt < now) return undefined;
    t.used = true; const { used: _u, ...out } = t; return out;
  }
}
type Row = Record<string, unknown>;
export class D1PasswordStore implements PasswordStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }
  async passwordFor(id: string) {
    const r = await this.db.prepare("SELECT account_id, hash, salt, iterations, name, updated_at FROM account_passwords WHERE account_id = ?").bind(id).first<Row>();
    return r ? { accountId: String(r.account_id), hash: String(r.hash), salt: String(r.salt), iterations: Number(r.iterations), name: r.name == null ? undefined : String(r.name), updatedAt: Number(r.updated_at) } : undefined;
  }
  async setPassword(p: StoredPassword) {
    await this.db.prepare("INSERT INTO account_passwords (account_id, hash, salt, iterations, name, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET hash = excluded.hash, salt = excluded.salt, iterations = excluded.iterations, name = COALESCE(excluded.name, account_passwords.name), updated_at = excluded.updated_at")
      .bind(p.accountId, p.hash, p.salt, p.iterations, p.name ?? null, p.updatedAt).run();
  }
  async deletePassword(id: string) { await this.db.prepare("DELETE FROM account_passwords WHERE account_id = ?").bind(id).run(); }
  async putToken(t: PwToken) {
    await this.db.prepare("INSERT INTO password_tokens (hash, email, purpose, pw_hash, pw_salt, pw_iterations, name, expires_at, used) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)")
      .bind(t.hash, t.email, t.purpose, t.pw?.hash ?? null, t.pw?.salt ?? null, t.pw?.iterations ?? null, t.name ?? null, t.expiresAt).run();
  }
  async consumeToken(hash: string, purpose: TokenPurpose, now: number) {
    const r = await this.db.prepare("UPDATE password_tokens SET used = 1 WHERE hash = ? AND purpose = ? AND used = 0 AND expires_at >= ? RETURNING hash, email, purpose, pw_hash, pw_salt, pw_iterations, name, expires_at")
      .bind(hash, purpose, now).first<Row>();
    if (!r) return undefined;
    return { hash: String(r.hash), email: String(r.email), purpose: String(r.purpose) as TokenPurpose, expiresAt: Number(r.expires_at), name: r.name == null ? undefined : String(r.name),
      ...(r.pw_hash == null ? {} : { pw: { hash: String(r.pw_hash), salt: String(r.pw_salt), iterations: Number(r.pw_iterations) } }) };
  }
}

// ---- service
type Session = { session: string; account: Pick<Account, "id" | "email" | "seat"> };
const store = (d: Deps): PasswordStore => { if (!d.passwords) throw new HttpError(503, "password_auth_unavailable"); return d.passwords; };
async function openSession(d: Deps, a: Account): Promise<Session> {
  const session = randomToken("ss");
  await d.store.putSession({ hash: await sha256Hex(session), accountId: a.id, expiresAt: d.now() + SESSION_TTL_MS });
  return { session, account: { id: a.id, email: a.email, seat: a.seat } };
}
const cleanName = (n: unknown) => (typeof n === "string" && n.trim() ? n.trim().slice(0, 100) : undefined);
// Per-email send budget shared with the magic link log. Over budget = send nothing but answer the same (no enumeration, no 429 oracle).
async function mayMail(d: Deps, email: string): Promise<boolean> {
  const now = d.now();
  if ((await d.store.loginRequestsSince(email, now - LOGIN_WINDOW_MS)) >= LOGIN_LIMIT) return false;
  await d.store.noteLoginRequest(email, now);
  return true;
}
async function issue(d: Deps, email: string, purpose: TokenPurpose, ttl: number, extra: { pw?: PwRecord; name?: string } = {}): Promise<string> {
  const token = randomToken(purpose === "signup" ? "su" : "pr");
  await store(d).putToken({ hash: await sha256Hex(token), email, purpose, expiresAt: d.now() + ttl, ...extra });
  return token;
}
const liveAccount = async (d: Deps, email: string) => { const a = await d.store.accountByEmail(email); return a && !a.deletedAt ? a : undefined; };

/** POST /auth/signup. Always 202 for a well-formed request; the account appears only when the emailed link is confirmed. */
export async function signup(d: Deps, b: Record<string, unknown>): Promise<void> {
  store(d);
  const email = normaliseEmail(b.email);
  if (!email) throw new HttpError(400, "invalid_email");
  const pw = checkPassword(b.password, email);
  const name = cleanName(b.name);
  const rec = await hashPassword(pw);   // always hashed, so an over-budget or existing email costs the same time as a fresh one
  if (!(await mayMail(d, email))) return;
  // PRE-HIJACK GUARD: if a live account already owns this email, never mail a signup link carrying the REQUESTER's password. The owner
  // clicking "confirm" would otherwise install a password the attacker chose. They get a reset link instead (they choose the password themselves).
  if (await liveAccount(d, email)) {
    const rt = await issue(d, email, "reset", RESET_TTL_MS);
    await d.mailer.send(email, "Set your TITANOS password", `Someone asked to create a TITANOS account with this email, which already has one. To set a password, open this link within 30 minutes and choose it yourself:\n${d.siteOrigin}/app/login#reset=${rt}\nIf you did not ask for this, ignore it. Nothing has changed.`);
    return;
  }
  const token = await issue(d, email, "signup", SIGNUP_TTL_MS, { pw: rec, name });
  await d.mailer.send(email, "Confirm your TITANOS account", `Open this link within 60 minutes to confirm your email and finish creating your account:\n${d.siteOrigin}/app/login#signup=${token}\nIf you did not ask for this, ignore it and nothing will be created.`);
}
/** POST /auth/signup/confirm {token}. Proves the email, creates the account (or sets the password on the existing one), opens a session. */
export async function confirmSignup(d: Deps, tokenIn: unknown): Promise<Session> {
  const ps = store(d);
  if (typeof tokenIn !== "string" || !tokenIn.startsWith("su_")) throw new HttpError(400, "invalid_token");
  const t = await ps.consumeToken(await sha256Hex(tokenIn), "signup", d.now());
  if (!t || !t.pw) throw new HttpError(401, "token_invalid_or_used");
  let acct = await liveAccount(d, t.email);
  const existed = !!acct;
  if (!acct) { acct = { id: randomToken("acc", 12), email: t.email, seat: "owner", createdAt: d.now() }; await d.store.putAccount(acct); }
  // An account that appeared after the link was issued is NOT given the link's password (pre-hijack race): the proven email still opens a session, like a magic link.
  if (existed) throw new HttpError(409, "account_exists_use_reset");
  await ps.setPassword({ accountId: acct.id, ...t.pw, name: t.name, updatedAt: d.now() });
  return openSession(d, acct);
}
/** POST /auth/login {email,password}. One generic 401 for unknown email, no password set, deleted account and wrong password. */
export async function loginWithPassword(d: Deps, b: Record<string, unknown>): Promise<Session> {
  const ps = store(d);
  const email = normaliseEmail(b.email);
  const pw = typeof b.password === "string" && b.password.length <= 1000 ? b.password : "";
  const acct = email ? await liveAccount(d, email) : undefined;
  const rec = acct ? await ps.passwordFor(acct.id) : undefined;
  const ok = await verifyPassword(pw, rec ?? (await dummyRecord()));   // always does the PBKDF2 work
  if (!acct || !rec || !ok) throw new HttpError(401, "invalid_credentials");
  return openSession(d, acct);
}
/** POST /auth/forgot {email}. Always 202. Mails a reset link only when a live account exists. */
export async function forgot(d: Deps, emailIn: unknown): Promise<void> {
  store(d);
  const email = normaliseEmail(emailIn);
  if (!email) return;   // malformed input gets the same 202: nothing to learn
  if (!(await mayMail(d, email))) return;
  if (!(await liveAccount(d, email))) return;
  const token = await issue(d, email, "reset", RESET_TTL_MS);
  await d.mailer.send(email, "Reset your TITANOS password", `Open this link within 30 minutes to choose a new password:\n${d.siteOrigin}/app/login#reset=${token}\nIf you did not ask for this, ignore it. Your password has not changed.`);
}
/** POST /auth/reset {token,password}. Single use. Ends every existing session, then opens a fresh one. */
export async function resetPassword(d: Deps, b: Record<string, unknown>): Promise<Session> {
  const ps = store(d);
  const tokenIn = b.token;
  if (typeof tokenIn !== "string" || !tokenIn.startsWith("pr_")) throw new HttpError(400, "invalid_token");
  const pw = checkPassword(b.password);
  const t = await ps.consumeToken(await sha256Hex(tokenIn), "reset", d.now());
  if (!t) throw new HttpError(401, "token_invalid_or_used");
  const acct = await liveAccount(d, t.email);
  if (!acct) throw new HttpError(401, "token_invalid_or_used");
  await ps.setPassword({ accountId: acct.id, ...(await hashPassword(pw)), updatedAt: d.now() });
  await d.store.deleteSessionsFor(acct.id);
  return openSession(d, acct);
}
/** POST /auth/password {current?,password} (authenticated). `current` is required once a password exists; a magic-link-only account may set its first without. */
export async function changePassword(d: Deps, a: Account, b: Record<string, unknown>): Promise<Session> {
  const ps = store(d);
  const pw = checkPassword(b.password, a.email);
  const cur = await ps.passwordFor(a.id);
  if (cur) {
    const ok = typeof b.current === "string" && b.current.length <= 1000 && (await verifyPassword(b.current, cur));
    if (!ok) throw new HttpError(401, "invalid_credentials");
  }
  await ps.setPassword({ accountId: a.id, ...(await hashPassword(pw)), updatedAt: d.now() });
  await d.store.deleteSessionsFor(a.id);
  return openSession(d, a);
}
