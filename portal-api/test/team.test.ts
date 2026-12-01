// Team members and roles API. Real D1TeamStore over FakeD1 (real SQLite, the real migrations). Synthetic emails only. No email is sent.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { D1TeamStore } from "../src/team.ts";

async function rig(opts: { noTeam?: boolean } = {}) {
  const h = make();
  const db = new FakeD1();
  if (!opts.noTeam) h.deps.team = { store: new D1TeamStore(db) };
  const a = await h.login("owner@acme.com.au"), b = await h.login("other@bolt.com.au");
  const get = async (p: string, token = a.session) => h.req("GET", p, { token });
  const post = async (p: string, body?: unknown, token = a.session) => h.req("POST", p, { token, body });
  const del = async (p: string, token = a.session) => h.req("DELETE", p, { token });
  return { h, a, b, db, get, post, del };
}

test("team: every route needs a session", async () => {
  const { h } = await rig();
  for (const [m, p] of [["GET", "/app/team"], ["POST", "/app/team"], ["DELETE", "/app/team/mem_x"]] as const) assert.equal((await h.req(m, p)).status, 401, p);
});
test("team: with no store wired the routes answer 503, never a fake list", async () => {
  const { h, get } = await rig({ noTeam: true });
  const r = await get("/app/team");
  assert.equal(r.status, 503); assert.equal((await h.j(r)).error, "team_unavailable");
});
test("team: the list starts with the owner, says roles are not enforced, and the max is 10", async () => {
  const { h, get } = await rig();
  const l = await h.j(await get("/app/team"));
  assert.equal(l.members.length, 1); assert.equal(l.members[0].role, "owner"); assert.equal(l.members[0].email, "owner@acme.com.au");
  assert.equal(l.enforced, false); assert.equal(l.max, 10);
});
test("team: invite returns a copyable link, sends no email, stores only a hash", async () => {
  const { h, post, db, get } = await rig();
  const before = h.mailer.outbox.length;
  const r = await post("/app/team", { email: " Sam@Acme.com.au ", role: "viewer" });
  assert.equal(r.status, 201);
  const j = await h.j(r);
  assert.equal(j.member.email, "sam@acme.com.au"); assert.equal(j.member.role, "viewer"); assert.equal(j.member.status, "invited");
  assert.match(j.inviteLink, /^https:\/\/titanos\.tech\/app\/login#team=tm_[0-9a-f]+$/); assert.equal(j.emailSent, false);
  assert.equal(h.mailer.outbox.length, before);
  const token = j.inviteLink.split("#team=")[1];
  const raw = JSON.stringify(db.db.prepare("SELECT * FROM team_members").all());
  assert.ok(!raw.includes(token), "token never stored");
  const l = await h.j(await get("/app/team"));
  assert.equal(l.members.length, 2);
  assert.ok(!JSON.stringify(l).includes(token) && !JSON.stringify(l).includes("inviteLink"));
});
test("team: a duplicate invite returns the existing member with no new link and no second row", async () => {
  const { h, post, db } = await rig();
  await post("/app/team", { email: "sam@acme.com.au", role: "viewer" });
  const r = await post("/app/team", { email: "SAM@acme.com.au", role: "admin" });
  assert.equal(r.status, 200);
  const j = await h.j(r);
  assert.equal(j.duplicate, true); assert.equal(j.member.role, "viewer"); assert.equal(j.inviteLink, undefined);
  assert.equal((db.db.prepare("SELECT COUNT(*) n FROM team_members").get() as any).n, 1);
});
test("team: inviting the owner's own email is refused", async () => {
  const { h, post } = await rig();
  const r = await post("/app/team", { email: "owner@acme.com.au", role: "admin" });
  assert.equal(r.status, 400); assert.equal((await h.j(r)).error, "already_owner");
});
test("team: role validation (owner cannot be granted, junk refused) and email validation", async () => {
  const { h, post } = await rig();
  for (const role of ["owner", "root", "", undefined, 5, null]) {
    const r = await post("/app/team", { email: "x@acme.com.au", role });
    assert.equal(r.status, 400, String(role)); assert.equal((await h.j(r)).error, "invalid_role");
  }
  for (const email of ["", "nope", undefined, 7]) assert.equal((await post("/app/team", { email, role: "viewer" })).status, 400, String(email));
  const m = (await h.j(await post("/app/team", { email: "x@acme.com.au", role: "viewer" }))).member;
  for (const role of ["owner", "root", undefined]) assert.equal((await post("/app/team", { id: m.id, role })).status, 400, String(role));
});
test("team: change role updates the member", async () => {
  const { h, post, get } = await rig();
  const m = (await h.j(await post("/app/team", { email: "x@acme.com.au", role: "viewer" }))).member;
  const r = await post("/app/team", { id: m.id, role: "admin" });
  assert.equal(r.status, 200); assert.equal((await h.j(r)).member.role, "admin");
  const l = await h.j(await get("/app/team"));
  assert.equal(l.members.find((x: any) => x.id === m.id).role, "admin");
});
test("team: scoped to the account: another account sees nothing and cannot change or revoke", async () => {
  const { h, b, post, get, del } = await rig();
  const m = (await h.j(await post("/app/team", { email: "x@acme.com.au", role: "viewer" }))).member;
  const l = await h.j(await get("/app/team", b.session));
  assert.equal(l.members.length, 1); assert.equal(l.members[0].email, "other@bolt.com.au");
  assert.equal((await post("/app/team", { id: m.id, role: "admin" }, b.session)).status, 404);
  assert.equal((await del(`/app/team/${m.id}`, b.session)).status, 404);
  const mine = await h.j(await get("/app/team"));
  assert.equal(mine.members.find((x: any) => x.id === m.id).role, "viewer");
  // the same email may be invited by a different account
  assert.equal((await post("/app/team", { email: "x@acme.com.au", role: "admin" }, b.session)).status, 201);
});
test("team: revoke removes the member from the list, is repeatable, and the email can be invited again", async () => {
  const { h, post, get, del } = await rig();
  const m = (await h.j(await post("/app/team", { email: "x@acme.com.au", role: "viewer" }))).member;
  const r = await del(`/app/team/${m.id}`);
  assert.equal(r.status, 200); assert.equal((await h.j(r)).member.status, "revoked");
  assert.equal((await del(`/app/team/${m.id}`)).status, 200);
  assert.equal((await h.j(await get("/app/team"))).members.length, 1);
  assert.equal((await post("/app/team", { id: m.id, role: "admin" })).status, 409);
  const again = await post("/app/team", { email: "x@acme.com.au", role: "admin" });
  assert.equal(again.status, 201);
  assert.equal((await h.j(await get("/app/team"))).members.length, 2);
});
test("team: the owner row cannot be revoked and an unknown id is 404", async () => {
  const { del } = await rig();
  assert.equal((await del("/app/team/owner")).status, 404);
  assert.equal((await del("/app/team/mem_nope")).status, 404);
});
test("team: at most 10 people including the owner", async () => {
  const { h, post, get } = await rig();
  for (let i = 1; i <= 9; i++) assert.equal((await post("/app/team", { email: `p${i}@acme.com.au`, role: "viewer" })).status, 201, String(i));
  const r = await post("/app/team", { email: "p10@acme.com.au", role: "viewer" });
  assert.equal(r.status, 429); assert.equal((await h.j(r)).error, "team_full");
  assert.equal((await h.j(await get("/app/team"))).members.length, 10);
});
test("team: unsupported methods are refused", async () => {
  const { h, a } = await rig();
  assert.equal((await h.req("PUT", "/app/team", { token: a.session, body: {} })).status, 405);
  assert.equal((await h.req("GET", "/app/team/mem_x", { token: a.session })).status, 405);
});
