// Native notifiers service: channel CRUD, double opt-in for email, test-send, the outbox (enqueue, tick, retries, digests) and the senders.
// A notifier is a destination on the outbox with a formatter, so retries, quiet hours, caps and dedupe are in one place and a new channel
// kind never touches them. Customer destinations are vetted by guard.ts, sealed at rest (AES-256-GCM, AAD bound to account and channel),
// never returned by any route (only a safe target hint), and posted through send.ts, the one outbound door.
// Telegram: the customer brings their OWN bot token and chat id. This module never reads Kyle's worker secrets (a test greps for it).
import { HttpError, randomToken, sha256Hex, normaliseEmail } from "../util.ts";
import type { Account } from "../store.ts";
import { openSecret, sealSecret, SealError } from "../enterprise/seal.ts";
import { assertPublicResolution, checkWebhookUrl, GuardError } from "./guard.ts";
import { buildMsg, testEvent, toDiscord, toEmail, toSlack, toTeams, toTelegram } from "./format.ts";
import { postJson, redact, type SendResult } from "./send.ts";
import { digestDue, inQuietHours, parseRules, RuleError, wants } from "./rules.ts";
import { KINDS, MAX_CHANNELS_PER_ACCOUNT, MAX_PER_HOUR, type ChannelRow, type NotifierKind, type NotifyDeps, type NotifyEvent, type OutboxRow, type Rules } from "./types.ts";

export const RETRY_MS = [30_000, 5 * 60_000, 30 * 60_000, 2 * 3_600_000, 6 * 3_600_000];   // after attempt 1..5; a sixth failure is dead
export const CONFIRM_TTL_MS = 3 * 86_400_000;
const LEASE_MS = 60_000, HOUR = 3_600_000, RETAIN_MS = 30 * 86_400_000, HELD_BATCH = 50;
const TG_TOKEN = /^\d{6,12}:[A-Za-z0-9_-]{30,50}$/, TG_CHAT = /^(-?\d{1,20}|@[A-Za-z0-9_]{5,32})$/;

const need = (d: NotifyDeps) => { if (!d.sealKeys) throw new HttpError(503, "notifier_unavailable"); return d.sealKeys; };
const ctx = (accountId: string, id: string) => `${accountId}|notifier|${id}`;
const cleanName = (v: unknown): string => {
  const s = String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
  if (!s || s.length > 60) throw new HttpError(400, "invalid_name");
  return s;
};
const hexId = (p: string) => randomToken(p, 12);

type Config = { url?: string; token?: string; chatId?: string; to?: string; unsub?: string };

function parseConfig(d: NotifyDeps, kind: NotifierKind, raw: unknown): Config {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new HttpError(400, "invalid_config");
  const c = raw as Record<string, unknown>;
  if (kind === "telegram") {
    const token = typeof c.token === "string" ? c.token.trim() : "", chatId = typeof c.chatId === "string" || typeof c.chatId === "number" ? String(c.chatId).trim() : "";
    if (!TG_TOKEN.test(token)) throw new HttpError(400, "invalid_bot_token");
    if (!TG_CHAT.test(chatId)) throw new HttpError(400, "invalid_chat_id");
    return { token, chatId };
  }
  if (kind === "email") {
    const to = normaliseEmail(c.to);
    if (!to) throw new HttpError(400, "invalid_email");
    return { to };
  }
  try { return { url: checkWebhookUrl(kind, c.url, d.config?.extraHosts?.[kind] ?? []) }; }
  catch (e) { if (e instanceof GuardError) throw new HttpError(400, e.code); throw e; }
}

const sealConfig = (d: NotifyDeps, accountId: string, id: string, c: Config) => sealSecret(need(d), JSON.stringify(c), ctx(accountId, id));
async function openConfig(d: NotifyDeps, ch: ChannelRow): Promise<Config> {
  return JSON.parse(await openSecret(need(d), ch.configSealed, ctx(ch.accountId, ch.id)));
}

// What the owner may see about a destination. Never the URL path, never a token, never the secret.
async function targetHint(d: NotifyDeps, ch: ChannelRow): Promise<string> {
  try {
    const c = await openConfig(d, ch);
    if (ch.kind === "telegram") return `chat ${c.chatId}`;
    if (ch.kind === "email") return c.to ?? "";
    return new URL(c.url!).hostname;
  } catch { return ""; }
}
export interface ChannelView { id: string; kind: NotifierKind; name: string; status: ChannelRow["status"]; target: string; rules: Rules; lastOkAt: number | null; lastError: string | null; createdAt: number }
async function view(d: NotifyDeps, ch: ChannelRow): Promise<ChannelView> {
  return { id: ch.id, kind: ch.kind, name: ch.name, status: ch.status, target: await targetHint(d, ch), rules: ch.rules, lastOkAt: ch.lastOkAt, lastError: ch.lastError, createdAt: ch.createdAt };
}

async function sendConfirm(d: NotifyDeps, to: string, name: string, token: string): Promise<void> {
  await d.mailer.send(to, "Confirm TITANOS security alerts to this address", [
    `Someone with a TITANOS account asked to send security alerts for their domains to this address (channel: ${name}).`,
    "", "If that is you or a colleague, confirm it here and alerts will start:", `${d.siteOrigin}/app/notifications#confirm=${token}`,
    "", "If you did not expect this, ignore this email. Nothing is sent to you until it is confirmed, and the request expires in 3 days.",
  ].join("\n"));
}

export async function createChannel(d: NotifyDeps, a: Pick<Account, "id">, body: Record<string, unknown>): Promise<ChannelView> {
  need(d);
  if (!KINDS.includes(body.kind as NotifierKind)) throw new HttpError(400, "invalid_kind");
  const kind = body.kind as NotifierKind, name = cleanName(body.name), cfg = parseConfig(d, kind, body.config);
  let rules: Rules;
  try { rules = parseRules(body.rules); } catch (e) { if (e instanceof RuleError) throw new HttpError(400, e.code); throw e; }
  if ((await d.store.countChannels(a.id)) >= MAX_CHANNELS_PER_ACCOUNT) throw new HttpError(409, "channel_limit");
  const id = hexId("nch"), now = d.now();
  let confirm: string | null = null;
  if (kind === "email") { cfg.unsub = randomToken("nu", 16); confirm = randomToken("nc", 16); }
  const row: ChannelRow = {
    id, accountId: a.id, kind, name, configSealed: await sealConfig(d, a.id, id, cfg), rules, status: kind === "email" ? "pending" : "active",
    confirmHash: confirm ? await sha256Hex(confirm) : null, confirmExpires: confirm ? now + CONFIRM_TTL_MS : null, unsubHash: cfg.unsub ? await sha256Hex(cfg.unsub) : null,
    lastOkAt: null, lastError: null, lastDigestAt: null, createdAt: now, updatedAt: now,
  };
  await d.store.insertChannel(row);
  if (confirm) {
    try { await sendConfirm(d, cfg.to!, name, confirm); }
    catch { await d.store.deleteChannel(a.id, id); throw new HttpError(503, "mailer_unavailable"); }   // a confirmation nobody received is not a channel
  }
  return view(d, row);
}

export async function listChannels(d: NotifyDeps, a: Pick<Account, "id">): Promise<{ channels: ChannelView[]; limit: number }> {
  const rows = await d.store.channelsFor(a.id);
  return { channels: await Promise.all(rows.map((r) => view(d, r))), limit: MAX_CHANNELS_PER_ACCOUNT };
}
async function own(d: NotifyDeps, a: Pick<Account, "id">, id: string): Promise<ChannelRow> {
  const c = await d.store.getChannel(a.id, id);
  if (!c) throw new HttpError(404, "not_found");   // same answer for another account's id: no existence oracle
  return c;
}
export async function getChannel(d: NotifyDeps, a: Pick<Account, "id">, id: string) { return view(d, await own(d, a, id)); }

export async function patchChannel(d: NotifyDeps, a: Pick<Account, "id">, id: string, body: Record<string, unknown>): Promise<ChannelView> {
  const ch = await own(d, a, id), now = d.now(), patch: Parameters<typeof d.store.updateChannel>[2] = {};
  if (body.name !== undefined) patch.name = cleanName(body.name);
  if (body.rules !== undefined) { try { patch.rules = parseRules(body.rules, ch.rules); } catch (e) { if (e instanceof RuleError) throw new HttpError(400, e.code); throw e; } }
  if (body.status !== undefined) {
    if (body.status !== "active" && body.status !== "paused") throw new HttpError(400, "invalid_status");
    if (ch.status === "pending") throw new HttpError(409, "not_confirmed");
    patch.status = body.status; if (body.status === "active") patch.lastError = null;
  }
  let confirm: string | null = null, mailTo = "";
  if (body.config !== undefined) {
    const cfg = parseConfig(d, ch.kind, body.config);
    if (ch.kind === "email") {
      const prev = await openConfig(d, ch).catch(() => ({} as Config));
      if (prev.to !== cfg.to) {   // a new address is a new opt-in: back to pending until that person confirms
        cfg.unsub = randomToken("nu", 16); confirm = randomToken("nc", 16); mailTo = cfg.to!;
        patch.status = "pending"; patch.confirmHash = await sha256Hex(confirm); patch.confirmExpires = now + CONFIRM_TTL_MS;
        await d.store.setUnsub(a.id, id, await sha256Hex(cfg.unsub));
      } else cfg.unsub = prev.unsub;
    }
    patch.configSealed = await sealConfig(d, a.id, id, cfg);
  }
  // rev-sec: a recipient who clicked unsubscribe has withdrawn consent. The owner cannot switch the channel back on (only a new address, which starts a fresh opt-in above, can).
  if (ch.kind === "email" && ch.lastError === "unsubscribed" && patch.status !== undefined && patch.status !== "pending") throw new HttpError(409, "recipient_unsubscribed");
  if (confirm) { try { await sendConfirm(d, mailTo, patch.name ?? ch.name, confirm); } catch { throw new HttpError(503, "mailer_unavailable"); } }
  await d.store.updateChannel(a.id, id, patch, now);
  return view(d, await own(d, a, id));
}

export async function deleteChannel(d: NotifyDeps, a: Pick<Account, "id">, id: string): Promise<{ ok: true }> {
  if (!(await d.store.deleteChannel(a.id, id))) throw new HttpError(404, "not_found");
  return { ok: true };
}

// Double opt-in: the link in the confirmation email is the only way a pending email channel becomes active.
export async function confirmChannel(d: NotifyDeps, token: unknown): Promise<{ ok: true; name: string }> {
  if (typeof token !== "string" || !/^nc_[0-9a-f]{32}$/.test(token)) throw new HttpError(400, "invalid_token");
  const ch = await d.store.channelByConfirm(await sha256Hex(token));
  if (!ch || ch.status !== "pending" || (ch.confirmExpires ?? 0) < d.now()) throw new HttpError(400, "invalid_token");
  await d.store.updateChannel(ch.accountId, ch.id, { status: "active", confirmHash: null, confirmExpires: null, lastError: null }, d.now());
  return { ok: true, name: ch.name };
}
// One click, no sign-in: the link in every email stops that channel. Idempotent.
export async function unsubscribeChannel(d: NotifyDeps, token: unknown): Promise<{ ok: true }> {
  if (typeof token !== "string" || !/^nu_[0-9a-f]{32}$/.test(token)) throw new HttpError(400, "invalid_token");
  const ch = await d.store.channelByUnsub(await sha256Hex(token));
  if (!ch) throw new HttpError(400, "invalid_token");
  if (ch.status !== "paused") await d.store.updateChannel(ch.accountId, ch.id, { status: "paused", lastError: "unsubscribed" }, d.now());
  return { ok: true };
}

// ---- senders ----
async function deliver(d: NotifyDeps, ch: ChannelRow, events: NotifyEvent[], digest: boolean): Promise<SendResult> {
  let cfg: Config;
  try { cfg = await openConfig(d, ch); } catch (e) { return { ok: false, status: 0, retry: false, snippet: e instanceof SealError ? "config_unreadable" : "config_invalid" }; }
  const msg = buildMsg(events, d.siteOrigin, { digest });
  if (ch.kind === "email") {
    if (!cfg.to || !cfg.unsub) return { ok: false, status: 0, retry: false, snippet: "config_invalid" };
    const m = toEmail(msg, `${d.siteOrigin}/app/notifications#unsubscribe=${cfg.unsub}`);
    try { await d.mailer.send(cfg.to, m.subject, m.text); return { ok: true, status: 200, retry: false, snippet: "" }; }
    catch { return { ok: false, status: 0, retry: true, snippet: "mailer_failed" }; }
  }
  const f = d.fetchFn ?? fetch;
  if (ch.kind === "telegram") {
    if (!cfg.token || !cfg.chatId) return { ok: false, status: 0, retry: false, snippet: "config_invalid" };
    const r = await postJson(f, `https://api.telegram.org/bot${cfg.token}/sendMessage`, toTelegram(msg, cfg.chatId));
    return { ...r, snippet: redact(r.snippet) };
  }
  let url: string;
  try {
    url = checkWebhookUrl(ch.kind, cfg.url, d.config?.extraHosts?.[ch.kind] ?? []);   // re-vetted at send time, not only at creation
    if (d.resolveHost) await assertPublicResolution(new URL(url).hostname, d.resolveHost);
  } catch (e) { return { ok: false, status: 0, retry: e instanceof GuardError && e.code === "resolve_failed", snippet: e instanceof GuardError ? e.code : "url_refused" }; }
  const body = ch.kind === "slack" ? toSlack(msg) : ch.kind === "teams" ? toTeams(msg) : toDiscord(msg, d.now());
  return postJson(f, url, body);
}

export async function testChannel(d: NotifyDeps, a: Pick<Account, "id">, id: string): Promise<{ ok: boolean; status: number; error?: string }> {
  const ch = await own(d, a, id);
  if (ch.status === "pending") throw new HttpError(409, "not_confirmed");
  if (ch.kind === "email" && ch.lastError === "unsubscribed") throw new HttpError(409, "recipient_unsubscribed");   // rev-sec: no test mail to someone who unsubscribed
  const r = await deliver(d, ch, [testEvent(d.now())], false);
  if (r.ok) await d.store.updateChannel(a.id, id, { lastOkAt: d.now(), lastError: null, ...(ch.status === "failing" ? { status: "active" as const } : {}) }, d.now());
  else await d.store.updateChannel(a.id, id, { lastError: failText(r) }, d.now());
  return { ok: r.ok, status: r.status, ...(r.ok ? {} : { error: failText(r) }) };
}
// What the owner sees as the reason. Our own codes (status 0) and a fixed word for a refused redirect; otherwise only the HTTP status. The vendor's reply text is never shown.
const failText = (r: SendResult) => (r.status === 0 ? r.snippet || "unreachable" : r.status >= 300 && r.status < 400 ? "redirect_refused" : `http_${r.status}`);

// ---- the outbox ----
const dedupeKey = (ev: NotifyEvent) => [ev.type, ev.domain?.id ?? "", ev.data.check ?? "", ev.data.episode ?? ev.id].join("|");

// Every string in a stored event is cut to 500 characters, so a hostile or runaway finding cannot overflow the row (the table caps it at 16 KiB).
const trimStrings = (v: unknown, depth = 0): unknown =>
  typeof v === "string" ? v.slice(0, 500) : Array.isArray(v) ? v.slice(0, 20).map((x) => trimStrings(x, depth + 1)) : v && typeof v === "object" && depth < 4 ? Object.fromEntries(Object.entries(v).slice(0, 30).map(([k, x]) => [k.slice(0, 60), trimStrings(x, depth + 1)])) : v;
export const trimEvent = (ev: NotifyEvent): NotifyEvent => trimStrings(ev) as NotifyEvent;

export type Route = "pending" | "held" | "skipped" | "duplicate";
// Called by the event emitter for each emitted event. Never throws for a single channel: one broken channel cannot block the others.
export async function enqueueEvent(d: NotifyDeps, accountId: string, evIn: NotifyEvent): Promise<Record<string, Route>> {
  const out: Record<string, Route> = {};
  const ev = trimEvent(evIn);
  const now = d.now();
  for (const ch of await d.store.channelsFor(accountId)) {
    try {
      if (ch.status !== "active" || !wants(ch.rules, ev)) { out[ch.id] = "skipped"; continue; }
      let state: "pending" | "held" = "pending";
      if (ch.rules.mode !== "instant" || inQuietHours(ch.rules, now) || (await d.store.countSince(ch.id, now - HOUR)) >= MAX_PER_HOUR) state = "held";
      const row: OutboxRow = { id: hexId("nob"), accountId, channelId: ch.id, eventId: ev.id, dedupe: await sha256Hex(`${ch.id}|${dedupeKey(ev)}`), event: ev, state, attempt: 0, nextAttemptAt: now, leaseUntil: null, lastStatus: null, lastError: null, createdAt: now, sentAt: null };
      out[ch.id] = (await d.store.insertOutbox(row)) ? state : "duplicate";
    } catch (e) { d.log?.(`notify enqueue failed for a channel: ${(e as Error)?.message ?? "error"}`); out[ch.id] = "skipped"; }
  }
  return out;
}

export interface TickResult { claimed: number; sent: number; retried: number; dead: number; digests: number }
export async function tick(d: NotifyDeps, limit = 25): Promise<TickResult> {
  const res: TickResult = { claimed: 0, sent: 0, retried: 0, dead: 0, digests: 0 };
  const now = d.now();
  for (const o of await d.store.claimDue(now, LEASE_MS, limit)) {
    res.claimed++;
    const ch = await d.store.getChannel(o.accountId, o.channelId);   // the row's own account id scopes the read: a mismatched pair finds nothing
    if (!ch || ch.status !== "active") { await d.store.markOutbox(o.id, { state: "dead", lastError: "channel_inactive" }); res.dead++; continue; }
    const r = await deliver(d, ch, [o.event], false);
    const attempt = o.attempt + 1;
    if (r.ok) { await d.store.markOutbox(o.id, { state: "sent", attempt, sentAt: now, lastStatus: r.status, lastError: null }); await d.store.updateChannel(ch.accountId, ch.id, { lastOkAt: now, lastError: null }, now); res.sent++; continue; }
    if (r.retry && attempt <= RETRY_MS.length) {
      await d.store.markOutbox(o.id, { state: "pending", attempt, nextAttemptAt: now + Math.max(RETRY_MS[attempt - 1], r.retryAfterMs ?? 0), lastStatus: r.status, lastError: failText(r) });
      await d.store.updateChannel(ch.accountId, ch.id, { lastError: failText(r) }, now); res.retried++; continue;
    }
    await d.store.markOutbox(o.id, { state: "dead", attempt, lastStatus: r.status, lastError: failText(r) }); res.dead++;
    await d.store.updateChannel(ch.accountId, ch.id, { lastError: failText(r), ...(r.gone || r.retry ? { status: "failing" as const } : {}) }, now);
  }
  res.digests = await flushHeld(d, now);
  await d.store.purgeOutbox(now - RETAIN_MS);
  return res;
}

// Held rows leave as ONE message per channel (a digest, or a single message when only one is waiting).
async function flushHeld(d: NotifyDeps, now: number): Promise<number> {
  let n = 0;
  for (const chId of await d.store.channelsWithHeld(50)) {
    const ch = await d.store.channelById(chId);
    if (!ch) continue;
    const rows = await d.store.held(chId, HELD_BATCH);
    if (ch.status !== "active") { for (const r of rows) await d.store.markOutbox(r.id, { state: "dead", lastError: "channel_inactive" }); continue; }
    if (inQuietHours(ch.rules, now)) continue;
    const due = ch.rules.mode === "instant" ? (await d.store.countSince(chId, now - HOUR)) < MAX_PER_HOUR : digestDue(ch.rules, ch.lastDigestAt, now);
    if (!due || rows.length === 0) continue;
    const r = await deliver(d, ch, rows.map((x) => x.event), rows.length > 1);
    if (r.ok) {
      for (const x of rows) await d.store.markOutbox(x.id, { state: "sent", sentAt: now, lastStatus: r.status, lastError: null });
      await d.store.updateChannel(ch.accountId, ch.id, { lastOkAt: now, lastError: null, lastDigestAt: now }, now); n++;
    } else if (!r.retry) {
      for (const x of rows) await d.store.markOutbox(x.id, { state: "dead", lastStatus: r.status, lastError: failText(r) });
      await d.store.updateChannel(ch.accountId, ch.id, { lastError: failText(r), ...(r.gone ? { status: "failing" as const } : {}) }, now);
    }   // a retryable failure leaves the rows held for the next tick
  }
  return n;
}
