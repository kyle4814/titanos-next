import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  escapeMd, brisbaneTime, formatBooking, formatCancel, formatAudit, sendTelegram,
  notifyBooking, notifyAudit, retryPending, listPending, PENDING_PREFIX,
} from '../src/notify.ts';

function kv() {
  const m = new Map<string, string>();
  return {
    m,
    get: async (k: string) => m.get(k) ?? null,
    put: async (k: string, v: string) => { m.set(k, v); },
    delete: async (k: string) => { m.delete(k); },
    list: async (o?: { prefix?: string }) => ({
      keys: [...m.keys()].filter((k) => k.startsWith(o?.prefix ?? '')).sort().map((name) => ({ name })),
    }),
  };
}
const SECRET = 'SECRET:TOKEN123';
const mkEnv = () => ({ TELEGRAM_BOT_TOKEN: SECRET, TELEGRAM_DM_ID: '42', BOOKINGS: kv() });
const ok = () => new Response('{}', { status: 200 });
const bad = () => new Response('no', { status: 500 });
const sleep = async () => {};
const B = {
  booking_id: 'b_1', name: 'Sam_*[x]', email: 'a.b@ex-ample.com', phone: '0400 000 000',
  business: 'Smith & Co (Pty)', topic: 'Cyber check!', start_iso: '2026-12-01T06:30:00Z',
  link: 'https://titanos.tech/ics/b_1',
};

test('escapeMd escapes every MarkdownV2 special', () => {
  assert.equal(escapeMd('a_b*c[d]e(f)g~h`i>j#k+l-m=n|o{p}q.r!s\\t'),
    'a\\_b\\*c\\[d\\]e\\(f\\)g\\~h\\`i\\>j\\#k\\+l\\-m\\=n\\|o\\{p\\}q\\.r\\!s\\\\t');
});

test('brisbaneTime uses UTC+10', () => {
  assert.equal(brisbaneTime('2026-12-01T06:30:00Z'), 'Tue 1 Dec, 4:30 pm AEST');
  assert.equal(brisbaneTime('nope'), 'unknown time');
});

test('booking template has all fields, escaped, no raw specials from input', () => {
  const t = formatBooking(B);
  assert.match(t, /^\*New booking\*/);
  for (const s of ['Tue 1 Dec, 4:30 pm AEST', 'Sam\\_\\*\\[x\\]', 'Smith & Co \\(Pty\\)', 'Cyber check\\!',
    'a\\.b@ex\\-ample\\.com', '0400 000 000', '[Open](https://titanos.tech/ics/b_1)']) {
    assert.ok(t.includes(s), s);
  }
  assert.ok(!/[–—]/.test(t));
});

test('cancel and audit templates', () => {
  assert.match(formatCancel(B), /^\*Booking cancelled\*[\s\S]*Was: Tue 1 Dec/);
  const a = formatAudit({ name: 'Jo', email: 'j@x.com', url: 'https://x.com', business_type: 'Plumber', message: 'hi' });
  assert.match(a, /^\*Free audit request\*/);
  assert.ok(a.includes('Site: https://x\\.com'));
});

test('long input is truncated under the Telegram limit', () => {
  const t = formatAudit({ name: 'a', email: 'b', url: 'c', message: 'x'.repeat(10000) });
  assert.ok(t.length < 4096);
});

test('sendTelegram posts to bot API with MarkdownV2', async () => {
  let url = '', body: any;
  const r = await sendTelegram(mkEnv(), 'hi', { fetchFn: (async (u: string, i: any) => { url = u; body = JSON.parse(i.body); return ok(); }) as any });
  assert.deepEqual(r, { ok: true });
  assert.equal(url, `https://api.telegram.org/bot${SECRET}/sendMessage`);
  assert.equal(body.chat_id, '42');
  assert.equal(body.parse_mode, 'MarkdownV2');
});

test('sendTelegram never leaks the token in errors', async () => {
  const r = await sendTelegram(mkEnv(), 'hi', { fetchFn: (async () => { throw new Error(`boom ${SECRET}`); }) as any });
  assert.equal(r.ok, false);
  assert.ok(!JSON.stringify(r).includes('TOKEN123'));
  const r2 = await sendTelegram({}, 'hi');
  assert.deepEqual(r2, { ok: false, error: 'telegram not configured' });
});

test('retries once then succeeds, nothing pending', async () => {
  const env = mkEnv(); let n = 0;
  const res = await notifyBooking(env, B, { sleep, fetchFn: (async () => (++n === 1 ? bad() : ok())) as any });
  assert.deepEqual(res, { sent: true, pending: false });
  assert.equal(n, 2);
  assert.equal((await listPending(env)).length, 0);
});

test('two failures store a pending alert; retryPending drains it', async () => {
  const env = mkEnv(); let n = 0;
  const res = await notifyAudit(env, { name: 'Jo', email: 'j@x.com', url: 'https://x.com' },
    { sleep, now: () => 1000, fetchFn: (async () => { n++; return bad(); }) as any });
  assert.deepEqual(res, { sent: false, pending: true });
  assert.equal(n, 2);
  const keys = await listPending(env);
  assert.equal(keys.length, 1);
  assert.ok(keys[0].startsWith(PENDING_PREFIX));
  const out = await retryPending(env, { fetchFn: (async () => ok()) as any });
  assert.deepEqual(out, { sent: 1, remaining: 0 });
  assert.equal((await listPending(env)).length, 0);
});

test('retryPending keeps alerts when Telegram is still down', async () => {
  const env = mkEnv();
  await notifyBooking(env, B, { sleep, fetchFn: (async () => bad()) as any });
  const out = await retryPending(env, { fetchFn: (async () => bad()) as any });
  assert.deepEqual(out, { sent: 0, remaining: 1 });
  assert.equal((await listPending(env)).length, 1);
});

test('notify never throws even if KV fails', async () => {
  const env = mkEnv(); env.BOOKINGS.put = async () => { throw new Error('kv down'); };
  const res = await notifyBooking(env, B, { sleep, fetchFn: (async () => bad()) as any });
  assert.deepEqual(res, { sent: false, pending: false });
});
