// Notifier source gates: one outbound door, no use of Kyle's own Telegram secrets, no dashes, a single route registration, and a
// mutation check that each scanner really does catch the violation it exists for. SYNTHETIC; reads files only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const dir = new URL("../src/notify/", import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith(".ts"));
const src = (f: string) => readFileSync(new URL(f, dir), "utf8");

export const callsFetch = (t: string) => /(^|[^.\w])(fetch|fetchFn)\s*\(/.test(t.replace(/\/\/.*$/gm, ""));
export const readsKylesTelegram = (t: string) => /TELEGRAM_(BOT_TOKEN|CHAT_ID)|env\.TELEGRAM|telegramNotifier/.test(t);
export const hasDash = (t: string) => /[–—]/.test(t);

test("only send.ts calls fetch; every other notify file goes through it", () => {
  for (const f of files) assert.equal(callsFetch(src(f)), f === "send.ts", f);
});
test("no notify file reads Kyle's own Telegram secrets or reuses his notifier (customers bring their own bot)", () => {
  for (const f of files) assert.equal(readsKylesTelegram(src(f)), false, f);
  const env = readFileSync(new URL("../src/env.ts", import.meta.url), "utf8");
  assert.ok(/TELEGRAM_BOT_TOKEN/.test(env), "the booking secrets still exist for Kyle's alert, untouched");
});
test("no em or en dashes in any notify source file", () => { for (const f of files) assert.equal(hasDash(src(f)), false, f); });
test("no logging of config in notify source: only the injected log, with fixed text", () => {
  for (const f of files) assert.ok(!/console\./.test(src(f)), f);
});
test("the route is registered once in index.ts, before the authenticated block", () => {
  const idx = readFileSync(new URL("../src/index.ts", import.meta.url), "utf8");
  assert.equal((idx.match(/notifyRoute\(/g) ?? []).length, 1);
  assert.ok(idx.indexOf("notifyRoute(") < idx.indexOf("const a = await svc.authenticate"));
});
test("the Telegram host is a constant: the customer supplies a token and chat id, never a URL", () => {
  const t = src("service.ts");
  assert.ok(t.includes("`https://api.telegram.org/bot${cfg.token}/sendMessage`"));
  assert.equal((t.match(/https:\/\/api\.telegram\.org/g) ?? []).length, 1);
});

test("mutation: each scanner catches the violation it guards", () => {
  assert.equal(callsFetch("const r = await fetch(url);"), true);
  assert.equal(callsFetch("const r = await fetchFn(url, {});"), true);
  assert.equal(callsFetch("// uses fetch(url) here\nconst x = 1;"), false);
  assert.equal(readsKylesTelegram("const t = env.TELEGRAM_BOT_TOKEN;"), true);
  assert.equal(readsKylesTelegram("import { telegramNotifier } from '../booking/telegram.ts'"), true);
  assert.equal(hasDash("a — b"), true); assert.equal(hasDash("a - b"), false);
});
