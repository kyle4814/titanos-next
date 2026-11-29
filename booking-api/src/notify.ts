// Telegram alerts for the booking Worker. Erasable TypeScript only (no enums, no parameter properties).
// Secrets: TELEGRAM_BOT_TOKEN and TELEGRAM_DM_ID come from Worker secrets. Never logged, never put in errors.

export interface KVLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
  list(opts?: { prefix?: string; limit?: number }): Promise<{ keys: { name: string }[] }>;
}

export interface NotifyEnv {
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_DM_ID?: string;
  BOOKINGS: KVLike;
}

export interface NotifyDeps {
  fetchFn?: typeof fetch;
  sleep?: (ms: number) => Promise<void>;
  now?: () => number;
}

export interface BookingInfo {
  booking_id: string;
  name: string;
  email: string;
  phone?: string;
  business?: string;
  topic: string;
  start_iso: string;
  link?: string;
}

export interface AuditInfo {
  name: string;
  email: string;
  url: string;
  business_type?: string;
  message?: string;
}

export type SendResult = { ok: true } | { ok: false; error: string };
export type NotifyResult = { sent: boolean; pending: boolean };

export const PENDING_PREFIX = 'alert:pending:';
export const PENDING_TTL_SECONDS = 60 * 60 * 24 * 14;
const MAX_FIELD = 300;
const MAX_MESSAGE = 3800; // Telegram limit is 4096

const MD2_SPECIAL = /[_*\[\]()~`>#+\-=|{}.!\\]/g;

/** Escape text for Telegram MarkdownV2 so user input can never break formatting. */
export function escapeMd(text: string): string {
  return String(text).replace(MD2_SPECIAL, (c) => '\\' + c);
}

function clean(value: string | undefined, max = MAX_FIELD): string {
  const s = String(value ?? '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return s.length > max ? s.slice(0, max - 1) + '…' : s;
}

/** Format an ISO instant in Brisbane time, e.g. "Mon 30 Nov, 4:30 pm AEST". */
export function brisbaneTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'unknown time';
  const parts = new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Brisbane',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const period = get('dayPeriod').toLowerCase();
  return `${get('weekday')} ${get('day')} ${get('month')}, ${get('hour')}:${get('minute')} ${period} AEST`;
}

function field(label: string, value: string | undefined): string {
  const v = clean(value);
  return v ? `${escapeMd(label)}: ${escapeMd(v)}` : '';
}

function assemble(title: string, lines: string[], link?: string): string {
  const body = [`*${escapeMd(title)}*`, ...lines.filter(Boolean)];
  if (link) {
    const safe = clean(link, 500).replace(/[)\\]/g, (c) => '\\' + c);
    body.push(`[Open](${safe})`);
  }
  const text = body.join('\n');
  return text.length > MAX_MESSAGE ? text.slice(0, MAX_MESSAGE) : text;
}

export function formatBooking(b: BookingInfo): string {
  return assemble(
    'New booking',
    [
      field('When', brisbaneTime(b.start_iso)),
      field('Name', b.name),
      field('Business', b.business),
      field('Topic', b.topic),
      field('Email', b.email),
      field('Phone', b.phone),
      field('Booking', b.booking_id),
    ],
    b.link,
  );
}

export function formatCancel(b: BookingInfo): string {
  return assemble(
    'Booking cancelled',
    [
      field('Was', brisbaneTime(b.start_iso)),
      field('Name', b.name),
      field('Business', b.business),
      field('Topic', b.topic),
      field('Email', b.email),
      field('Phone', b.phone),
      field('Booking', b.booking_id),
    ],
    b.link,
  );
}

export function formatAudit(a: AuditInfo): string {
  return assemble('Free audit request', [
    field('Name', a.name),
    field('Email', a.email),
    field('Site', a.url),
    field('Business type', a.business_type),
    field('Message', a.message ? clean(a.message, 600) : ''),
  ]);
}

/** One Bot API sendMessage call. Never throws; the error string never contains the token. */
export async function sendTelegram(
  env: Pick<NotifyEnv, 'TELEGRAM_BOT_TOKEN' | 'TELEGRAM_DM_ID'>,
  text: string,
  deps: NotifyDeps = {},
): Promise<SendResult> {
  const token = env.TELEGRAM_BOT_TOKEN;
  const chat = env.TELEGRAM_DM_ID;
  if (!token || !chat) return { ok: false, error: 'telegram not configured' };
  const f = deps.fetchFn ?? fetch;
  try {
    const res = await f(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        chat_id: chat,
        text,
        parse_mode: 'MarkdownV2',
        disable_web_page_preview: true,
      }),
    });
    if (res.ok) return { ok: true };
    return { ok: false, error: `telegram http ${res.status}` };
  } catch {
    return { ok: false, error: 'telegram network error' };
  }
}

/** Store an alert that could not be delivered. Returns the KV key. */
export async function storePending(
  env: Pick<NotifyEnv, 'BOOKINGS'>,
  text: string,
  deps: NotifyDeps = {},
): Promise<string> {
  const ts = (deps.now ?? Date.now)();
  const rand = Math.random().toString(36).slice(2, 8);
  const key = `${PENDING_PREFIX}${String(ts).padStart(15, '0')}:${rand}`;
  await env.BOOKINGS.put(key, JSON.stringify({ text, ts }), { expirationTtl: PENDING_TTL_SECONDS });
  return key;
}

export async function listPending(env: Pick<NotifyEnv, 'BOOKINGS'>, limit = 50): Promise<string[]> {
  const out = await env.BOOKINGS.list({ prefix: PENDING_PREFIX, limit });
  return out.keys.map((k) => k.name);
}

/** Send with one retry; if both fail, store as pending. Never throws. */
export async function deliver(env: NotifyEnv, text: string, deps: NotifyDeps = {}): Promise<NotifyResult> {
  const sleep = deps.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  let r = await sendTelegram(env, text, deps);
  if (!r.ok) {
    await sleep(500);
    r = await sendTelegram(env, text, deps);
  }
  if (r.ok) return { sent: true, pending: false };
  try {
    await storePending(env, text, deps);
    return { sent: false, pending: true };
  } catch {
    return { sent: false, pending: false };
  }
}

/** Re-send stored alerts (single attempt each). Delete on success. Call from a cron or the next request. */
export async function retryPending(
  env: NotifyEnv,
  deps: NotifyDeps = {},
  limit = 20,
): Promise<{ sent: number; remaining: number }> {
  const keys = await listPending(env, limit);
  let sent = 0;
  for (const key of keys) {
    const raw = await env.BOOKINGS.get(key);
    if (!raw) continue;
    let text = '';
    try {
      text = JSON.parse(raw).text;
    } catch {
      await env.BOOKINGS.delete(key);
      continue;
    }
    const r = await sendTelegram(env, text, deps);
    if (!r.ok) break; // Telegram is down; stop hammering it
    await env.BOOKINGS.delete(key);
    sent++;
  }
  return { sent, remaining: keys.length - sent };
}

export const notifyBooking = (env: NotifyEnv, b: BookingInfo, deps?: NotifyDeps) =>
  deliver(env, formatBooking(b), deps);
export const notifyCancel = (env: NotifyEnv, b: BookingInfo, deps?: NotifyDeps) =>
  deliver(env, formatCancel(b), deps);
export const notifyAudit = (env: NotifyEnv, a: AuditInfo, deps?: NotifyDeps) =>
  deliver(env, formatAudit(a), deps);
