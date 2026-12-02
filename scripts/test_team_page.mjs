// test_team_page.mjs - /app/team: model rules, honest copy (roles recorded and not enforced, no email sent), no dashes, no payments or model calls,
// and a browser run on the built export (out/) with the portal API mocked by page.route from portal-api/src/team.ts response shapes.
// Usage: node --experimental-strip-types scripts/test_team_page.mjs [out]   (the browser part needs `npm run build` first; it is skipped when out/ has no team page)
import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync, createReadStream } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(path.join(ROOT, f), "utf8");
let fail = 0;
const t = async (n, f) => { try { await f(); console.log("PASS " + n); } catch (e) { fail = 1; console.log("FAIL " + n + ": " + e.message); } };

const model = await import(path.join(ROOT, "app/app/team/model.ts"));
const client = read("app/app/team/client.tsx"), lib = read("lib/team.ts"), api = read("portal-api/src/team.ts");

const m = (id, email, role, status = "active", createdAt = 1) => ({ id, email, role, status, createdAt });
await t("email validation", () => {
  assert.equal(model.emailProblem("sam@acme.com.au"), "");
  assert.equal(model.emailProblem("  Sam@Acme.com.au "), "");
  for (const bad of ["", "   ", "nope", "a@b", "a b@c.com", "@x.com"]) assert.notEqual(model.emailProblem(bad), "", bad);
  assert.notEqual(model.emailProblem("a".repeat(250) + "@x.com"), "");
});
await t("revoked members are hidden, owner first, then by date", () => {
  const v = model.visibleMembers([m("b", "b@x.com", "viewer", "invited", 5), m("r", "r@x.com", "viewer", "revoked", 2), m("o", "o@x.com", "owner", "active", null), m("a", "a@x.com", "admin", "invited", 3)]);
  assert.deepEqual(v.map((x) => x.id), ["o", "a", "b"]);
});
await t("max 10 people including the owner, seats left and count line", () => {
  assert.equal(model.MAX_MEMBERS, 10);
  const nine = [m("o", "o@x.com", "owner", "active", null), ...Array.from({ length: 8 }, (_, i) => m("p" + i, `p${i}@x.com`, "viewer", "invited", i))];
  assert.equal(model.seatsLeft(nine), 1);
  assert.equal(model.seatsLeft([...nine, m("z", "z@x.com", "viewer")]), 0);
  assert.equal(model.seatsLeft([...nine, m("z", "z@x.com", "viewer"), m("y", "y@x.com", "viewer")]), 0);
  assert.equal(model.countLine(nine), "9 of 10 people, including you");
});
await t("roles offered to invite are admin and viewer only", () => { assert.deepEqual([...model.INVITE_ROLES], ["admin", "viewer"]); assert.match(api, /INVITE_ROLES = \["admin", "viewer"\]/); });
await t("error codes the API throws all have plain text", () => {
  for (const code of ["invalid_email", "invalid_role", "already_owner", "team_full", "not_found", "member_revoked", "team_unavailable"]) { assert.ok(model.TEAM_ERRORS[code], code); assert.match(api, new RegExp(`"${code}"`), code); }
  assert.equal(model.teamError("zzz", "fallback"), "fallback"); assert.equal(model.teamError(null, "fallback"), "fallback");
});
await t("duplicate and fresh invite wording", () => {
  assert.match(model.inviteText({ duplicate: true, member: { email: "a@x.com" } }), /already on the team/);
  assert.match(model.inviteText({ duplicate: false, member: { email: "a@x.com" } }), /No email was sent/);
});
await t("page says roles are recorded and not enforced, and that no email is sent", () => {
  assert.match(model.NOT_ENFORCED, /recorded and not yet enforced on other pages/);
  assert.match(model.NO_EMAIL, /No email is sent/); assert.match(model.NO_EMAIL, /not built yet/);
  assert.match(client, /NOT_ENFORCED/); assert.match(client, /NO_EMAIL/); assert.match(client, /data-testid="not-enforced"/);
});
await t("client uses the team calls, confirms a removal by name, and has one h1", () => {
  for (const f of ["listTeam(", "inviteMember(", "changeMemberRole(", "revokeMember("]) assert.ok(client.includes(f), f);
  assert.match(client, /Yes, remove \$\{m\.email\}/); assert.equal((client.match(/<h1>/g) || []).length, 1);
  assert.match(lib, /"\/app\/team"/); assert.match(lib, /\/app\/team\/\$\{encodeURIComponent/);
});
await t("backend: scoped to the account, token hashed, no email sent", () => {
  assert.match(api, /a\.id/); assert.match(api, /sha256Hex\(token\)/); assert.doesNotMatch(api, /mailer|\.send\(/);
  assert.match(read("portal-api/src/index.ts"), /seg\[1\] === "team"/);
});
await t("no Stripe, checkout, secrets file or model call", () => {
  for (const s of [client, lib, api, read("app/app/team/model.ts")]) assert.doesNotMatch(s, /stripe|checkout|titanos_env|anthropic|\.complete\(/i);
});
await t("no em or en dashes and no banned words in team files", () => {
  for (const f of ["app/app/team/client.tsx", "app/app/team/model.ts", "app/app/team/page.tsx", "app/app/team/team.module.css", "lib/team.ts", "portal-api/src/team.ts", "portal-api/migrations/0031_team_members.sql"]) {
    const s = read(f); assert.doesNotMatch(s, /[–—]/, f); assert.doesNotMatch(s, /\b(leverage|robust|seamless|cutting-edge|unlock|delve|holistic|streamline|ecosystem)\b/i, f);
  }
});
await t("css uses tokens: no hard-coded hex colours except white text", () => {
  const css = read("app/app/team/team.module.css"); const hex = css.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  assert.deepEqual(hex.filter((h) => !/^#fff(fff)?$/i.test(h)), []);
});

// ---- browser part (needs the built export) ----
const out = path.resolve(process.argv[2] || path.join(ROOT, "out"));
const hasPage = existsSync(path.join(out, "app/team.html")) || existsSync(path.join(out, "app/team/index.html"));
if (!hasPage) console.log("SKIP browser: no built app/team page in " + out + " (run the build first)");
else {
  const { chromium } = await import("playwright");
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
  const srv = http.createServer((q, r) => {
    let f = path.join(out, decodeURIComponent(q.url.split("?")[0]));
    if (!f.startsWith(out)) { r.writeHead(403).end(); return; }
    if (existsSync(f) && statSync(f).isDirectory()) f = existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f + ".html";
    else if (!existsSync(f) && existsSync(f + ".html")) f += ".html";
    if (!existsSync(f)) { r.writeHead(404).end(); return; }
    r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); createReadStream(f).pipe(r);
  });
  await new Promise((ok) => srv.listen(0, "127.0.0.1", ok));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const SESSION = "sess_team_test";
  // The API in memory, shaped like portal-api/src/team.ts. members holds stored rows; the owner row is always first.
  let members = [], n = 0; const calls = [];
  const view = (r) => ({ id: r.id, email: r.email, role: r.role, status: r.status, createdAt: r.createdAt });
  const owner = { id: "owner", email: "owner@acme.com.au", role: "owner", status: "active", createdAt: null };
  const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body), headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, DELETE, OPTIONS" } });
  const handle = (route) => {
    const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0], m2 = req.method();
    if (m2 === "OPTIONS") return respond(route, 204, {});
    calls.push(`${m2} ${p}`);
    let b = {}; try { b = JSON.parse(req.postData() || "{}"); } catch {}
    if (p === "/app/team" && m2 === "GET") return respond(route, 200, { members: [owner, ...members.filter((x) => x.status !== "revoked").map(view)], max: 10, enforced: false });
    if (p === "/app/team" && m2 === "POST" && b.id) {
      const row = members.find((x) => x.id === b.id); if (!row) return respond(route, 404, { error: "not_found" });
      row.role = b.role; return respond(route, 200, { member: view(row) });
    }
    if (p === "/app/team" && m2 === "POST") {
      const email = String(b.email).trim().toLowerCase();
      const ex = members.find((x) => x.email === email && x.status !== "revoked"); if (ex) return respond(route, 200, { duplicate: true, member: view(ex) });
      if (members.filter((x) => x.status !== "revoked").length + 1 >= 10) return respond(route, 429, { error: "team_full" });
      const row = { id: "mem_" + ++n, email, role: b.role, status: "invited", createdAt: Date.UTC(2026, 11, 1) + n }; members.push(row);
      return respond(route, 201, { duplicate: false, member: view(row), inviteLink: "https://titanos.tech/app/login#team=tm_" + "ab".repeat(24), emailSent: false });
    }
    if (p.startsWith("/app/team/") && m2 === "DELETE") { const row = members.find((x) => x.id === p.split("/").pop()); if (!row) return respond(route, 404, { error: "not_found" }); row.status = "revoked"; return respond(route, 200, { member: view(row) }); }
    return respond(route, 404, { error: "not_found" });
  };
  const b = await chromium.launch();
  try {
    const errors = [];
    const open = async (width, height, seed = true) => {
      const ctx = await b.newContext({ viewport: { width, height }, isMobile: width < 600, hasTouch: width < 600 });
      if (seed) await ctx.addInitScript((s) => { try { localStorage.setItem("titanos.session", s); } catch {} }, SESSION);
      await ctx.route("https://titanos.tech/api/portal/**", handle);
      const pg = await ctx.newPage(); pg.on("pageerror", (e) => errors.push(String(e)));
      await pg.goto(base + "/app/team", { waitUntil: "load" });
      return { ctx, pg };
    };
    let { ctx, pg } = await open(390, 844);
    await t("browser: owner row and the not-enforced notice show on a phone", async () => {
      await pg.waitForSelector('[data-testid="not-enforced"]');
      assert.match(await pg.locator('[data-testid="not-enforced"]').innerText(), /not yet enforced on other pages/);
      assert.match(await pg.locator('[data-testid="count"]').innerText(), /1 of 10 people/);
      assert.match(await pg.locator("main.pp-main").innerText(), /owner@acme\.com\.au \(you\)/);
      assert.equal(await pg.locator("h1").count(), 1);
      assert.ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)), "no sideways scroll at 390px");
    });
    await t("browser: a bad email is refused before any call", async () => {
      await pg.fill("#tm-email", "nope"); await pg.click("text=Record invite and get link");
      assert.match(await pg.locator("#tm-email-err").innerText(), /does not look like an email/);
      assert.ok(!calls.includes("POST /app/team"));
    });
    await t("browser: invite shows a copyable link, says no email was sent, lists the person", async () => {
      await pg.fill("#tm-email", " Sam@Acme.com.au "); await pg.selectOption("#tm-role", "viewer"); await pg.click("text=Record invite and get link");
      await pg.waitForSelector('[data-testid="invite-link"]');
      assert.match(await pg.locator('[data-testid="invite-link"] code').innerText(), /^https:\/\/titanos\.tech\/app\/login#team=tm_/);
      assert.match(await pg.locator('[data-testid="msg"]').innerText(), /No email was sent/);
      assert.match(await pg.locator('[data-testid="count"]').innerText(), /2 of 10 people/);
      assert.match(await pg.locator("main.pp-main").innerText(), /sam@acme\.com\.au/);
    });
    await t("browser: the same email again says it is already on the team and shows no new link", async () => {
      await pg.fill("#tm-email", "sam@acme.com.au"); await pg.click("text=Record invite and get link");
      await pg.waitForFunction(() => /already on the team/.test(document.querySelector('[data-testid="msg"]')?.textContent || ""));
      assert.equal(await pg.locator('[data-testid="invite-link"]').count(), 0);
      assert.match(await pg.locator('[data-testid="count"]').innerText(), /2 of 10 people/);
    });
    await t("browser: change role saves and says nothing else changes yet", async () => {
      await pg.selectOption("#role-mem_1", "admin");
      await pg.waitForFunction(() => /is now Admin/.test(document.querySelector('[data-testid="msg"]')?.textContent || ""));
      assert.match(await pg.locator('[data-testid="msg"]').innerText(), /not enforced/);
      assert.equal(members[0].role, "admin");
    });
    await t("browser: remove asks to confirm by name, Keep them cancels, confirm removes", async () => {
      await pg.click('button[aria-label="Remove sam@acme.com.au"]');
      assert.match(await pg.locator('[role="group"]').innerText(), /Remove sam@acme\.com\.au from the team/);
      await pg.click("text=Keep them"); assert.equal(members[0].status, "invited");
      await pg.click('button[aria-label="Remove sam@acme.com.au"]'); await pg.click("text=Yes, remove sam@acme.com.au");
      await pg.waitForFunction(() => /1 of 10 people/.test(document.querySelector('[data-testid="count"]')?.textContent || ""));
      assert.equal(members[0].status, "revoked");
    });
    await t("browser: a full team disables the form and says so", async () => {
      for (let i = 0; i < 9; i++) members.push({ id: "mem_f" + i, email: `f${i}@acme.com.au`, role: "viewer", status: "invited", createdAt: 10 + i });
      await ctx.close(); ({ ctx, pg } = await open(1440, 900));
      await pg.waitForSelector('[data-testid="full"]');
      assert.ok(await pg.locator("#tm-email").isDisabled());
      assert.match(await pg.locator('[data-testid="count"]').innerText(), /10 of 10 people/);
    });
    await t("browser: signed out shows the sign in prompt and makes no team call", async () => {
      await ctx.close(); calls.length = 0; ({ ctx, pg } = await open(390, 844, false));
      await pg.waitForSelector("text=to manage your team");
      assert.ok(!calls.some((c) => c.includes("/app/team")));
    });
    await t("browser: no page errors", () => assert.deepEqual(errors, []));
    await ctx.close();
  } finally { await b.close(); srv.close(); }
}
process.exit(fail);
