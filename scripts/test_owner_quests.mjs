// test_owner_quests.mjs - the /app/quests page uses real API data only, never words an unproven quest as done,
// keeps guided quests free of a fix button, and carries no banned dashes. Run: node scripts/test_owner_quests.mjs
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
let passed = 0;
const t = (name, fn) => { fn(); passed++; console.log("ok  ", name); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const client = read("app/app/quests/client.tsx"), model = read("app/app/quests/model.ts"), page = read("app/app/quests/page.tsx");

t("page exists, noindex, canonical /app/quests", () => { assert.match(page, /index: false/); assert.match(page, /titanos\.tech\/app\/quests"/); assert.ok(existsSync(new URL("../app/app/quests/client.tsx", import.meta.url))); });
t("reads quests and level/XP from the real API, no model call, no Stripe", () => {
  assert.match(client, /listQuests\(/); assert.match(client, /getOverview\(/);
  assert.doesNotMatch(client + model, /api\.stripe\.com|anthropic|openai|fetch\(/i);
});
t("auto quests get a fix button, guided quests only show steps", () => {
  assert.match(client, /q\.kind === "auto"\s*\?/); assert.match(model, /kind === "auto"/); assert.match(model, /Show me the steps/);
});
t("XP is described as paid only after a re-scan proves it, and completed list is the API's done set", () => {
  assert.match(client, /re-scan proves/); assert.match(client, /data\.done\.map/);
});
t("no em or en dashes and no AI-tell words", () => {
  for (const [n, s] of [["client", client], ["model", model]]) {
    assert.doesNotMatch(s, /[–—]/, n);
    assert.doesNotMatch(s, /\b(leverage|robust|holistic|delve|seamless|cutting-edge|streamline|synergy)\b/i, n);
  }
});
console.log(`\ntest_owner_quests: ${passed} passed`);
