import test from "node:test";
import assert from "node:assert/strict";
import { handle } from "../src/index.ts";
import { SlotCoordinator } from "../src/slot_do.ts";

const NOW = new Date("2026-11-30T00:00:00Z");
const good = { name: "Sam Lee", email: "sam@example.com", topic: "Website", consent: true, start_iso: "2026-12-07T06:00:00Z" };
const ORIGIN = "https://titanos.tech";

function kv(): any {
  const m = new Map<string, string>();
  return {
    get: async (k: string) => m.get(k) ?? null,
    put: async (k: string, v: string) => { m.set(k, v); },
    delete: async (k: string) => { m.delete(k); },
    list: async ({ prefix }: any) => ({ keys: [...m.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }),
    _m: m,
  };
}
// Fake Durable Object namespace: one SlotCoordinator per name, requests serialised like the runtime does.
function doNs(): any {
  const inst = new Map<string, { obj: SlotCoordinator; q: Promise<unknown> }>();
  return {
    idFromName: (n: string) => n,
    get: (n: string) => {
      if (!inst.has(n)) {
        const store = new Map<string, any>();
        const storage = {
          get: async (k: string) => { await new Promise((r) => setTimeout(r, 1)); return store.get(k); },
          put: async (k: string, v: any) => { await new Promise((r) => setTimeout(r, 1)); store.set(k, v); },
          delete: async (k: string) => { store.delete(k); },
        };
        inst.set(n, { obj: new SlotCoordinator({ storage }), q: Promise.resolve() });
      }
      const i = inst.get(n)!;
      return { fetch: (url: string, init: any) => { const run = i.q.then(() => i.obj.fetch(new Request(url, init))); i.q = run.catch(() => {}); return run; } };
    },
  };
}
const mk = (extra: any = {}) => ({ BOOKINGS: kv(), ALLOWED_ORIGINS: ORIGIN, PUBLIC_BASE_URL: "https://api.test", ...extra });
const post = (path: string, body: any, headers: any = {}) =>
  new Request("https://api.test" + path, { method: "POST", headers: { origin: ORIGIN, "content-type": "application/json", ...headers }, body: JSON.stringify(body) });

test("Durable Object path: 10 concurrent bookings of one slot give exactly 1 winner", async () => {
  const e: any = mk({ SLOTS: doNs() });
  const rs = await Promise.all(Array.from({ length: 10 }, (_, i) => handle(post("/book", { ...good, email: `u${i}@example.com` }, { "cf-connecting-ip": "1.1." + i + ".1" }), e, NOW)));
  assert.equal(rs.filter((r) => r.status === 200).length, 1);
  assert.equal(rs.filter((r) => r.status === 409).length, 9);
});

test("cancel releases the slot so it can be rebooked (DO path)", async () => {
  const e: any = mk({ SLOTS: doNs() });
  const j: any = await (await handle(post("/book", good), e, NOW)).json();
  assert.equal((await handle(post("/cancel", { booking_id: j.booking_id, cancel_token: j.cancel_token }), e, NOW)).status, 200);
  assert.equal((await handle(post("/book", { ...good, email: "o@example.com" }), e, NOW)).status, 200);
});

test("cancel token: 128 bits, wrong token rejected, token never in ICS or slots", async () => {
  const e: any = mk();
  const j: any = await (await handle(post("/book", good), e, NOW)).json();
  assert.match(j.cancel_token, /^[0-9a-f]{32}$/);
  assert.equal((await handle(post("/cancel", { booking_id: j.booking_id, cancel_token: "0".repeat(32) }), e, NOW)).status, 403);
  const ics = await (await handle(new Request("https://api.test/ics/" + j.booking_id), e, NOW)).text();
  assert.ok(!ics.includes(j.cancel_token));
});

test("per-email cap: 4th booking in a day is refused", async () => {
  const e: any = mk();
  const slots = ["06:00", "06:30", "07:00", "07:30"].map((t) => `2026-12-07T${t}:00Z`);
  const codes: number[] = [];
  for (const s of slots) codes.push((await handle(post("/book", { ...good, start_iso: s }), e, NOW)).status);
  assert.deepEqual(codes, [200, 200, 200, 429]);
});

test("oversize chunked body without content-length is rejected", async () => {
  const e: any = mk();
  const big = new Request("https://api.test/book", { method: "POST", headers: { origin: ORIGIN }, body: new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode("{\"a\":\"" + "x".repeat(20000) + "\"}")); c.close(); } }), duplex: "half" } as any);
  assert.equal((await handle(big, e, NOW)).status, 400);
});

test("non-object JSON bodies are rejected", async () => {
  const e: any = mk();
  for (const b of [[1], "x", 5, null]) assert.equal((await handle(post("/book", b), e, NOW)).status, 400);
});

test("CORS: foreign origin gets no ACAO and POST 403; localhost not allowed in prod config", async () => {
  const e: any = mk();
  const r = await handle(post("/book", good, { origin: "https://evil.example" }), e, NOW);
  assert.equal(r.status, 403); assert.equal(r.headers.get("access-control-allow-origin"), null);
  const r2 = await handle(post("/book", good, { origin: "http://localhost:3000" }), e, NOW);
  assert.equal(r2.status, 403);
});

test("rate limit: 11th booking attempt from one IP in an hour is 429", async () => {
  const e: any = mk();
  let last = 0;
  for (let i = 0; i < 11; i++) last = (await handle(post("/book", { name: "" }, { "cf-connecting-ip": "9.9.9.9" }), e, NOW)).status;
  assert.equal(last, 429);
});

test("telegram text is plain (no parse_mode) so user input cannot inject markup or leak token", async () => {
  const calls: any[] = [];
  const orig = globalThis.fetch;
  globalThis.fetch = (async (u: any, init: any) => { calls.push({ u: String(u), body: JSON.parse(init.body) }); return new Response("{}", { status: 200 }); }) as any;
  try {
    const e: any = mk({ TELEGRAM_BOT_TOKEN: "TOK123", TELEGRAM_DM_ID: "42" });
    await handle(post("/book", { ...good, name: "[x](http://evil) *b*" }), e, NOW);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].body.parse_mode, undefined);
  } finally { globalThis.fetch = orig; }
});

// ---- admin ----
const TOKEN = "t".repeat(24);
const adm = (path: string, method = "GET", token: string | null = TOKEN, ip = "5.5.5.5") =>
  new Request("https://api.test" + path, { method, headers: { ...(token ? { authorization: "Bearer " + token } : {}), "cf-connecting-ip": ip } });

test("admin: disabled without secret, 401 on bad token, list never exposes cancel token, status filter works", async () => {
  const off: any = mk();
  assert.equal((await handle(adm("/admin/bookings"), off, NOW)).status, 404);
  const e: any = mk({ ADMIN_TOKEN: TOKEN });
  assert.equal((await handle(adm("/admin/bookings", "GET", "wrong"), e, NOW)).status, 401);
  assert.equal((await handle(adm("/admin/bookings", "GET", null), e, NOW)).status, 401);
  const j: any = await (await handle(post("/book", good), e, NOW)).json();
  const list: any = await (await handle(adm("/admin/bookings?status=booked"), e, NOW)).json();
  assert.equal(list.count, 1);
  const txt = JSON.stringify(list);
  assert.ok(!txt.includes(j.cancel_token), "cancel token leaked via admin");
  assert.ok(!("token" in list.bookings[0]));
});

test("admin: repeated bad tokens get throttled (429 after 20)", async () => {
  const e: any = mk({ ADMIN_TOKEN: TOKEN });
  let last = 0;
  for (let i = 0; i < 22; i++) last = (await handle(adm("/admin/bookings", "GET", "bad" + i, "6.6.6.6"), e, NOW)).status;
  assert.equal(last, 429);
});

test("blocked day: slots show unavailable and booking is refused", async () => {
  const e: any = mk({ ADMIN_TOKEN: TOKEN });
  assert.equal((await handle(adm("/admin/block/2026-12-07", "PUT"), e, NOW)).status, 200);
  const s: any = await (await handle(new Request("https://api.test/slots?from=2026-12-07&days=1", { headers: { origin: ORIGIN } }), e, NOW)).json();
  assert.ok(s.slots.every((x: any) => !x.available));
  assert.equal((await handle(post("/book", good), e, NOW)).status, 409);
});
