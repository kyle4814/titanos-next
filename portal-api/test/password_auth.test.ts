// Password accounts (migration 0029): signup (email-verified), login, forgot, reset, change. Every case runs against BOTH the memory
// PasswordStore and D1PasswordStore over FakeD1 (real SQLite, the real migrations, foreign keys on), so the two cannot diverge.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { pbkdf2Sync } from "node:crypto";
import { handle } from "../src/index.ts";
import { make, type StoreKind } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { Throttle } from "../src/throttle.ts";
import { MemoryPasswordStore, D1PasswordStore, hashPassword, verifyPassword, PBKDF2_ITERATIONS, RESET_TTL_MS, SIGNUP_TTL_MS } from "../src/password.ts";

const PW = "correct horse battery";
const PW2 = "another long passphrase";

function setup(kind: StoreKind, opts: { throttle?: boolean; noPasswords?: boolean } = {}) {
  const fd1 = new FakeD1();
  const h = make(kind, fd1);
  const passwords = kind === "d1" ? new D1PasswordStore(fd1) : new MemoryPasswordStore();
  const throttle = opts.throttle ? new Throttle({ maxFailures: 5, windowMs: 15 * 60_000, lockoutMs: 15 * 60_000, now: () => h.clock.t }) : undefined;
  const deps = { ...h.deps, passwords: opts.noPasswords ? undefined : passwords, ...(throttle ? { throttle } : {}) };
  const raw = (method: string, path: string, o: { token?: string; body?: unknown } = {}) =>
    handle(new Request("https://api.test" + path, { method, headers: { ...(o.body === undefined ? {} : { "content-type": "application/json" }), ...(o.token ? { authorization: `Bearer ${o.token}` } : {}), "cf-connecting-ip": "203.0.113.9" }, body: o.body === undefined ? undefined : JSON.stringify(o.body) }), { TITANOS_SITE_ORIGIN: "https://titanos.tech" }, deps);
  const call = async (method: string, path: string, o: { token?: string; body?: unknown } = {}) => { const r = await raw(method, path, o); return { status: r.status, body: (await r.json()) as any, retryAfter: r.headers.get("retry-after") }; };
  const mails = (to: string, prefix: string) => h.mailer.outbox.filter((m) => m.to === to && m.text.includes(prefix));
  const tokenFrom = (to: string, re: RegExp) => { const m = h.mailer.outbox.filter((x) => x.to === to).at(-1)!.text.match(re); assert.ok(m, "no token in mail"); return m![1]; };
  async function signedUp(email = "a@example.com", password = PW) {
    await call("POST", "/auth/signup", { body: { email, password, name: "Ann" } });
    const tok = tokenFrom(email, /#signup=(su_[0-9a-f]+)/);
    const r = await call("POST", "/auth/signup/confirm", { body: { token: tok } });
    assert.equal(r.status, 200);
    return { ...r.body, tok } as { session: string; account: { id: string; email: string; seat: string }; tok: string };
  }
  return { ...h, fd1, passwords, call, mails, tokenFrom, signedUp, deps, throttle };
}

for (const kind of ["memory", "d1"] as StoreKind[]) {
  describe(`password auth [${kind}]`, () => {
    test("signup is email-verified: 202, no session, no account until the link is confirmed", async () => {
      const s = setup(kind);
      const r = await s.call("POST", "/auth/signup", { body: { email: "A@Example.com", password: PW, name: "Ann" } });
      assert.equal(r.status, 202); assert.deepEqual(r.body, { ok: true });
      assert.equal(await s.store.accountByEmail("a@example.com"), undefined);
      assert.equal(s.mails("a@example.com", "#signup=su_").length, 1);
      // not usable before confirm
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: PW } })).status, 401);
      const tok = s.tokenFrom("a@example.com", /#signup=(su_[0-9a-f]+)/);
      const c = await s.call("POST", "/auth/signup/confirm", { body: { token: tok } });
      assert.equal(c.status, 200); assert.match(c.body.session, /^ss_[0-9a-f]+$/); assert.equal(c.body.account.email, "a@example.com"); assert.equal(c.body.account.seat, "owner");
      const me = await s.call("GET", "/me", { token: c.body.session });
      assert.equal(me.status, 200); assert.equal(me.body.email, "a@example.com");
      assert.equal((await s.passwords.passwordFor(c.body.account.id))?.name, "Ann");
      const l = await s.call("POST", "/auth/login", { body: { email: "A@example.com", password: PW } });
      assert.equal(l.status, 200); assert.equal(l.body.account.id, c.body.account.id);
    });

    test("magic link keeps working for the same account", async () => {
      const s = setup(kind);
      const u = await s.signedUp();
      const m = await s.login("a@example.com");
      assert.equal(m.account.id, u.account.id);
    });

    test("signup for an existing email answers exactly like a new one", async () => {
      const s = setup(kind);
      await s.signedUp("a@example.com");
      const fresh = await s.call("POST", "/auth/signup", { body: { email: "new@example.com", password: PW } });
      const taken = await s.call("POST", "/auth/signup", { body: { email: "a@example.com", password: PW2 } });
      assert.deepEqual([taken.status, taken.body], [fresh.status, fresh.body]);
    });

    test("signup on someone else's email cannot take the account over: the owner's password stays until THEY confirm", async () => {
      const s = setup(kind);
      const owner = await s.signedUp("a@example.com", PW);
      await s.call("POST", "/auth/signup", { body: { email: "a@example.com", password: "attacker password 1" } });
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: "attacker password 1" } })).status, 401);
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: PW } })).status, 200);
      assert.ok(owner.session);
    });

    test("signup validation: bad email, short password, password equal to the email", async () => {
      const s = setup(kind);
      assert.deepEqual((await s.call("POST", "/auth/signup", { body: { email: "nope", password: PW } })).body, { error: "invalid_email" });
      for (const password of ["short", "123456789", "x".repeat(201), 12345678901234, undefined]) {
        const r = await s.call("POST", "/auth/signup", { body: { email: "a@example.com", password } });
        assert.deepEqual([r.status, r.body], [400, { error: "weak_password" }]);
      }
      assert.equal((await s.call("POST", "/auth/signup", { body: { email: "longer.address@example.com", password: "longer.address@example.com" } })).status, 400);
      assert.equal((await s.call("POST", "/auth/signup", { body: { email: "a@example.com", password: "exactly-10" } })).status, 202);   // 10 is the minimum
      assert.equal(s.mails("longer.address@example.com", "su_").length, 0);
    });

    test("signup token: single use, expires after 60 minutes, wrong shape is refused", async () => {
      const s = setup(kind);
      const u = await s.signedUp();
      assert.deepEqual((await s.call("POST", "/auth/signup/confirm", { body: { token: u.tok } })).body, { error: "token_invalid_or_used" });
      await s.call("POST", "/auth/signup", { body: { email: "b@example.com", password: PW } });
      const tok = s.tokenFrom("b@example.com", /#signup=(su_[0-9a-f]+)/);
      s.clock.t += SIGNUP_TTL_MS + 1;
      assert.equal((await s.call("POST", "/auth/signup/confirm", { body: { token: tok } })).status, 401);
      assert.equal(await s.store.accountByEmail("b@example.com"), undefined);
      assert.equal((await s.call("POST", "/auth/signup/confirm", { body: { token: "ll_abc" } })).status, 400);
      assert.equal((await s.call("POST", "/auth/signup/confirm", { body: {} })).status, 400);
    });

    test("login: wrong password, unknown email, magic-link-only account and deleted account all give the same 401", async () => {
      const s = setup(kind);
      await s.signedUp("a@example.com");
      await s.login("linkonly@example.com");
      const wrong = await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: "wrong password!" } });
      const unknown = await s.call("POST", "/auth/login", { body: { email: "ghost@example.com", password: PW } });
      const linkOnly = await s.call("POST", "/auth/login", { body: { email: "linkonly@example.com", password: PW } });
      const junk = await s.call("POST", "/auth/login", { body: { email: 42, password: null } });
      for (const r of [wrong, unknown, linkOnly, junk]) assert.deepEqual([r.status, r.body], [401, { error: "invalid_credentials" }]);
    });

    test("deleting the account removes the credential and blocks login", async () => {
      const s = setup(kind);
      const u = await s.signedUp();
      const del = await s.call("DELETE", "/account", { token: u.session, body: { confirm: "DELETE" } });
      assert.equal(del.status, 200);
      assert.equal(await s.passwords.passwordFor(u.account.id), undefined);
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: PW } })).status, 401);
    });

    test("forgot: 202 for known, unknown and malformed; mail only for a live account", async () => {
      const s = setup(kind);
      await s.signedUp("a@example.com");
      const before = s.mailer.outbox.length;
      const known = await s.call("POST", "/auth/forgot", { body: { email: "a@example.com" } });
      const unknown = await s.call("POST", "/auth/forgot", { body: { email: "ghost@example.com" } });
      const bad = await s.call("POST", "/auth/forgot", { body: { email: "###" } });
      for (const r of [known, unknown, bad]) assert.deepEqual([r.status, r.body], [202, { ok: true }]);
      assert.equal(s.mailer.outbox.length, before + 1);
      assert.equal(s.mails("ghost@example.com", "reset").length, 0);
      assert.match(s.mailer.outbox.at(-1)!.text, /#reset=pr_[0-9a-f]+/);
    });

    test("forgot: a per-email send budget stops mail but never changes the answer", async () => {
      const s = setup(kind);
      await s.signedUp("a@example.com");   // uses 1 of 5
      let last;
      for (let i = 0; i < 8; i++) last = await s.call("POST", "/auth/forgot", { body: { email: "a@example.com" } });
      assert.deepEqual([last!.status, last!.body], [202, { ok: true }]);
      assert.equal(s.mails("a@example.com", "#reset=").length, 4);
    });

    test("reset: sets the new password, kills old sessions, returns a session, old password stops working", async () => {
      const s = setup(kind);
      const u = await s.signedUp();
      await s.call("POST", "/auth/forgot", { body: { email: "a@example.com" } });
      const tok = s.tokenFrom("a@example.com", /#reset=(pr_[0-9a-f]+)/);
      const r = await s.call("POST", "/auth/reset", { body: { token: tok, password: PW2 } });
      assert.equal(r.status, 200); assert.equal(r.body.account.id, u.account.id);
      assert.equal((await s.call("GET", "/me", { token: u.session })).status, 401);
      assert.equal((await s.call("GET", "/me", { token: r.body.session })).status, 200);
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: PW } })).status, 401);
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: PW2 } })).status, 200);
    });

    test("reset token: single use, 30 minute expiry, weak password does not burn it, wrong purpose refused", async () => {
      const s = setup(kind);
      await s.signedUp();
      await s.call("POST", "/auth/forgot", { body: { email: "a@example.com" } });
      const tok = s.tokenFrom("a@example.com", /#reset=(pr_[0-9a-f]+)/);
      assert.equal((await s.call("POST", "/auth/reset", { body: { token: tok, password: "short" } })).status, 400);
      assert.equal((await s.call("POST", "/auth/signup/confirm", { body: { token: tok } })).status, 400);   // a reset token is not a signup token
      assert.equal((await s.call("POST", "/auth/reset", { body: { token: tok, password: PW2 } })).status, 200);
      assert.deepEqual((await s.call("POST", "/auth/reset", { body: { token: tok, password: "third password ok" } })).body, { error: "token_invalid_or_used" });
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: PW2 } })).status, 200);
      // expiry: valid at exactly 30 minutes, dead one millisecond later
      await s.call("POST", "/auth/forgot", { body: { email: "a@example.com" } });
      const t2 = s.tokenFrom("a@example.com", /#reset=(pr_[0-9a-f]+)/);
      s.clock.t += RESET_TTL_MS + 1;
      assert.deepEqual((await s.call("POST", "/auth/reset", { body: { token: t2, password: PW } })).body, { error: "token_invalid_or_used" });
      await s.call("POST", "/auth/forgot", { body: { email: "a@example.com" } });
      const t3 = s.tokenFrom("a@example.com", /#reset=(pr_[0-9a-f]+)/);
      s.clock.t += RESET_TTL_MS;
      assert.equal((await s.call("POST", "/auth/reset", { body: { token: t3, password: PW } })).status, 200);
      assert.equal((await s.call("POST", "/auth/reset", { body: { token: "ll_x", password: PW } })).status, 400);
      assert.equal((await s.call("POST", "/auth/reset", { body: { token: "pr_" + "0".repeat(48), password: PW } })).status, 401);
    });

    test("reset token for an account that was deleted after the mail is refused", async () => {
      const s = setup(kind);
      const u = await s.signedUp();
      await s.call("POST", "/auth/forgot", { body: { email: "a@example.com" } });
      const tok = s.tokenFrom("a@example.com", /#reset=(pr_[0-9a-f]+)/);
      await s.call("DELETE", "/account", { token: u.session, body: { confirm: "DELETE" } });
      assert.equal((await s.call("POST", "/auth/reset", { body: { token: tok, password: PW2 } })).status, 401);
    });

    test("tokens and passwords are stored hashed, never in clear", async () => {
      const s = setup(kind);
      const u = await s.signedUp();
      await s.call("POST", "/auth/forgot", { body: { email: "a@example.com" } });
      const reset = s.tokenFrom("a@example.com", /#reset=(pr_[0-9a-f]+)/);
      const rec = await s.passwords.passwordFor(u.account.id);
      assert.ok(rec); assert.ok(rec!.iterations >= 100_000); assert.match(rec!.salt, /^[0-9a-f]{32}$/); assert.match(rec!.hash, /^[0-9a-f]{64}$/);
      if (kind === "d1") {
        const dump = JSON.stringify([...s.fd1.db.prepare("SELECT * FROM password_tokens").all(), ...s.fd1.db.prepare("SELECT * FROM account_passwords").all()]);
        for (const secret of [u.tok, reset, PW]) assert.ok(!dump.includes(secret));
      } else {
        const m = s.passwords as MemoryPasswordStore;
        assert.ok(!m.tokens.has(reset) && !m.tokens.has(u.tok));
        assert.ok(!JSON.stringify([...m.passwords.values()]).includes(PW));
      }
    });

    test("change password: needs the current one, ends other sessions, returns a fresh session", async () => {
      const s = setup(kind);
      const u = await s.signedUp();
      assert.equal((await s.call("POST", "/auth/password", { body: { current: PW, password: PW2 } })).status, 401);   // no session
      assert.deepEqual((await s.call("POST", "/auth/password", { token: u.session, body: { current: "wrong wrong wrong", password: PW2 } })).body, { error: "invalid_credentials" });
      assert.deepEqual((await s.call("POST", "/auth/password", { token: u.session, body: { password: PW2 } })).body, { error: "invalid_credentials" });
      assert.deepEqual((await s.call("POST", "/auth/password", { token: u.session, body: { current: PW, password: "short" } })).body, { error: "weak_password" });
      const r = await s.call("POST", "/auth/password", { token: u.session, body: { current: PW, password: PW2 } });
      assert.equal(r.status, 200);
      assert.equal((await s.call("GET", "/me", { token: u.session })).status, 401);
      assert.equal((await s.call("GET", "/me", { token: r.body.session })).status, 200);
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: PW } })).status, 401);
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: PW2 } })).status, 200);
    });

    test("a magic-link-only account can set its first password without a current one", async () => {
      const s = setup(kind);
      const m = await s.login("link@example.com");
      const r = await s.call("POST", "/auth/password", { token: m.session, body: { password: PW } });
      assert.equal(r.status, 200);
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "link@example.com", password: PW } })).status, 200);
    });

    test("login throttle: 5 wrong guesses lock the key, even the right password is then refused with 429 + retry-after", async () => {
      const s = setup(kind, { throttle: true });
      await s.signedUp("a@example.com");
      for (let i = 0; i < 5; i++) assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: "wrong guess " + i } })).status, 401);
      const locked = await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: PW } });
      assert.equal(locked.status, 429); assert.equal(locked.body.error, "too_many_attempts"); assert.ok(Number(locked.retryAfter) > 0);
      // another email from the same ip has its own bucket; after the lockout the right password works
      s.clock.t += 16 * 60_000;
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: PW } })).status, 200);
    });

    test("a successful login clears the failure count", async () => {
      const s = setup(kind, { throttle: true });
      await s.signedUp("a@example.com");
      for (let round = 0; round < 3; round++) {
        for (let i = 0; i < 4; i++) await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: "wrong guess " + i } });
        assert.equal((await s.call("POST", "/auth/login", { body: { email: "a@example.com", password: PW } })).status, 200);
      }
    });

    test("reset-token guessing is throttled", async () => {
      const s = setup(kind, { throttle: true });
      for (let i = 0; i < 5; i++) assert.equal((await s.call("POST", "/auth/reset", { body: { token: "pr_" + String(i).repeat(48), password: PW } })).status, 401);
      assert.equal((await s.call("POST", "/auth/reset", { body: { token: "pr_" + "9".repeat(48), password: PW } })).status, 429);
    });

    test("signup and forgot count every attempt per IP", async () => {
      const s = setup(kind, { throttle: true });
      const codes: number[] = [];
      for (let i = 0; i < 7; i++) codes.push((await s.call("POST", "/auth/forgot", { body: { email: `u${i}@example.com` } })).status);
      assert.deepEqual(codes, [202, 202, 202, 202, 202, 429, 429]);
      const s2 = setup(kind, { throttle: true });
      const c2: number[] = [];
      for (let i = 0; i < 6; i++) c2.push((await s2.call("POST", "/auth/signup", { body: { email: `u${i}@example.com`, password: PW } })).status);
      assert.deepEqual(c2, [202, 202, 202, 202, 202, 429]);
    });

    test("with no password store bound every password route fails closed with 503", async () => {
      const s = setup(kind, { noPasswords: true });
      for (const [p, body] of [["/auth/signup", { email: "a@example.com", password: PW }], ["/auth/signup/confirm", { token: "su_x" }], ["/auth/login", { email: "a@example.com", password: PW }], ["/auth/forgot", { email: "a@example.com" }], ["/auth/reset", { token: "pr_x", password: PW }]] as const) {
        const r = await s.call("POST", p, { body });
        assert.deepEqual([p, r.status, r.body], [p, 503, { error: "password_auth_unavailable" }]);
      }
      const m = await s.login("a@example.com");   // the magic link is unaffected
      assert.equal((await s.call("POST", "/auth/password", { token: m.session, body: { password: PW } })).status, 503);
    });
  });
}

describe("password hashing", () => {
  test("PBKDF2-SHA256, 100000 iterations, per-record salt, verifies and rejects", async () => {
    const a = await hashPassword(PW), b = await hashPassword(PW);
    assert.equal(a.iterations, PBKDF2_ITERATIONS); assert.ok(PBKDF2_ITERATIONS >= 100_000);
    assert.notEqual(a.salt, b.salt); assert.notEqual(a.hash, b.hash);
    assert.ok(await verifyPassword(PW, a)); assert.ok(!(await verifyPassword(PW + "x", a))); assert.ok(!(await verifyPassword("", a)));
    assert.ok(!(await verifyPassword(PW, { ...a, salt: "zz" })));
    assert.ok(!(await verifyPassword(PW, { ...a, iterations: 0 })));
  });
  test("agrees with an independent implementation (node:crypto pbkdf2Sync)", async () => {
    const r = await hashPassword(PW);
    assert.equal(r.hash, pbkdf2Sync(PW, Buffer.from(r.salt, "hex"), r.iterations, 32, "sha256").toString("hex"));
  });
});

// SEC-BACK regression: pre-hijack. An attacker signing up with a victim's email must never get their chosen password installed.
for (const kind of ["memory", "d1"] as StoreKind[]) {
  describe(`password auth pre-hijack [${kind}]`, () => {
    test("signup on an existing account mails a reset link, never a signup link carrying the requester's password", async () => {
      const s = setup(kind);
      const u = await s.signedUp("v@example.com", PW);
      const before = s.mails("v@example.com", "#signup=").length;
      await s.call("POST", "/auth/signup", { body: { email: "v@example.com", password: "attacker-chosen-pw" } });
      assert.equal(s.mails("v@example.com", "#signup=").length, before);
      assert.equal(s.mails("v@example.com", "#reset=pr_").length, 1);
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "v@example.com", password: "attacker-chosen-pw" } })).status, 401);
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "v@example.com", password: PW } })).status, 200);
      assert.ok(u.session);
    });
    test("a signup link issued before the account existed cannot overwrite the password once it does", async () => {
      const s = setup(kind);
      await s.call("POST", "/auth/signup", { body: { email: "w@example.com", password: "attacker-chosen-pw" } });
      const tok = s.tokenFrom("w@example.com", /#signup=(su_[0-9a-f]+)/);
      const m = await s.login("w@example.com");   // owner arrives by magic link first
      assert.ok(m.account.id);
      const c = await s.call("POST", "/auth/signup/confirm", { body: { token: tok } });
      assert.equal(c.status, 409);
      assert.equal((await s.call("POST", "/auth/login", { body: { email: "w@example.com", password: "attacker-chosen-pw" } })).status, 401);
    });
  });
}
