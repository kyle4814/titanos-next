// test_agent_tools_page.mjs - /app/agent-tools: model mapping against a fixture shaped like portal-api GET /agent/tools,
// snippet carries no key material, EXAMPLE label present, PROVEN only when the API says so, no Stripe or model calls.
// Usage: node --experimental-strip-types scripts/test_agent_tools_page.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(path.join(ROOT, f), "utf8");
const m = await import(path.join(ROOT, "app/app/agent-tools/model.ts"));
let fail = 0;
const t = async (n, f) => { try { await f(); console.log("PASS " + n); } catch (e) { fail = 1; console.log("FAIL " + n + ": " + e.message); } };

// Fixture shaped like publicTool() and CREDIT_PACKS in portal-api.
const FIX = {
  tools: [
    { name: "catalogue_list", title: "List the catalogue", description: "d1", scope: "catalogue:read", credits: 0, modelBacked: false, inputSchema: {} },
    { name: "domain_check", title: "Passive email-security check", description: "d2", scope: "scan:read", credits: 5, modelBacked: false, inputSchema: {} },
    { name: "explain_finding", title: "Explain a finding (model-backed)", description: "d3", scope: "explain:model", credits: 25, modelBacked: true, inputSchema: {} },
    { name: "one", title: "One", description: "d4", scope: "x", credits: 1, modelBacked: false },
  ],
  creditPacks: [{ id: "credits_2000", credits: 2000, amountCents: 2000 }, { id: "credits_50000", credits: 50000, amountCents: 50000 }],
  creditRate: "1 credit = AU$0.01 (example rate)",
};

await t("maps tools: name, scope, credits, modelBacked", () => {
  const r = m.mapTools(FIX.tools);
  assert.equal(r.length, 4);
  assert.deepEqual([r[1].name, r[1].scope, r[1].credits, r[1].modelBacked], ["domain_check", "scan:read", 5, false]);
  assert.equal(r[2].modelBacked, true);
  assert.equal(r[0].creditsLabel, "Free");
  assert.equal(r[3].creditsLabel, "1 credit per call");
  assert.equal(r[1].creditsLabel, "5 credits per call");
});
await t("PROVEN badge off unless the API says proven: true", () => {
  assert.ok(m.mapTools(FIX.tools).every((x) => x.proven === false));
  assert.equal(m.mapTools([{ name: "a", proven: true }])[0].proven, true);
  assert.equal(m.mapTools([{ name: "a", proven: "yes" }])[0].proven, false);
  assert.doesNotMatch(read("portal-api/src/agent/tools.ts").match(/export const publicTool[^\n]*/)[0], /proven/i, "API grew a proven field: wire it");
});
await t("bad input maps to empty, never throws", () => {
  assert.deepEqual(m.mapTools(null), []);
  assert.deepEqual(m.mapTools([null, 3, {}, { name: 5 }]), []);
  assert.deepEqual(m.mapPacks(undefined), []);
  assert.equal(m.mapTools([{ name: "a", credits: -4 }])[0].credits, 0);
});
await t("packs map to AU$ labels", () => {
  const p = m.mapPacks(FIX.creditPacks);
  assert.equal(p[0].label, "2,000 credits for AU$20");
  assert.equal(p[1].priceLabel, "AU$500");
});
await t("snippet uses the real origin, a placeholder key and no key material", () => {
  const s = m.mcpSnippet("https://api.titanos.tech/");
  const j = JSON.parse(s);
  assert.equal(j.mcpServers.titanos.url, "https://api.titanos.tech/mcp");
  assert.equal(j.mcpServers.titanos.headers.Authorization, "Bearer YOUR_API_KEY");
  assert.doesNotMatch(s, /tk_[0-9a-zA-Z]|sk_|pk_live|[0-9a-f]{32}/);
  const cfg = read("lib/config.ts");
  assert.match(cfg, /API_BASE_URL: "https:\/\/api\.titanos\.tech"/);
});
await t("credit bar clamps and is null when signed out", () => {
  const p = m.mapPacks(FIX.creditPacks);
  assert.equal(m.creditBar(null, p), null);
  assert.equal(m.creditBar(25000, p).pct, 50);
  assert.equal(m.creditBar(999999, p).pct, 100);
  assert.equal(m.creditBar(0, p).pct, 0);
});
await t("EXAMPLE label present in model and page, rate string from API shown", () => {
  assert.equal(m.EXAMPLE_LABEL, "EXAMPLE");
  const c = read("app/app/agent-tools/client.tsx");
  assert.ok((c.match(/EXAMPLE_LABEL/g) || []).length >= 4);
  assert.match(c, /st\.rate/);
  assert.match(FIX.creditRate, /example/);
});
await t("page is noindex and canonical, uses public tools and credits routes, no write calls", () => {
  assert.match(read("app/app/agent-tools/page.tsx"), /index: false/);
  assert.match(read("app/app/agent-tools/page.tsx"), /\/app\/agent-tools/);
  const l = read("lib/agenttools.ts");
  assert.match(l, /"GET", "\/agent\/tools", undefined, false/);
  assert.match(l, /"GET", "\/agent\/credits"/);
  assert.doesNotMatch(l, /"POST"|topup/);
});
await t("no Stripe, no model call, no secrets read", () => {
  for (const f of ["app/app/agent-tools/client.tsx", "app/app/agent-tools/model.ts", "lib/agenttools.ts"]) assert.doesNotMatch(read(f), /stripe|anthropic|\.complete\(|titanos_env|process\.env/i, f);
});
await t("no dashes or hype words in copy", () => {
  for (const f of ["app/app/agent-tools/client.tsx", "app/app/agent-tools/model.ts", "app/app/agent-tools/page.tsx", "app/app/agent-tools/agenttools.module.css"]) {
    assert.doesNotMatch(read(f), /[–—]/, f);
    assert.doesNotMatch(read(f), /\b(leverage|robust|seamless|cutting-edge|unlock|revolutionary|powerful)\b/i, f);
  }
});
await t("css uses tokens, no hex", () => { assert.doesNotMatch(read("app/app/agent-tools/agenttools.module.css"), /#[0-9a-fA-F]{3,8}\b/); });
console.log(fail ? "FAILED" : "all passed");
process.exit(fail);
