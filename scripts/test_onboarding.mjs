// test_onboarding.mjs - first-run flow: step logic comes from server facts, wiring uses routes that exist, honest copy.
// Run: node scripts/test_onboarding.mjs   (part of npm test)
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { STEPS, currentStep, stepState, pickDomain, dnsHost } from "../components/app/onboardModel.ts";
let passed = 0;
const t = (name, fn) => { fn(); passed++; console.log("ok  ", name); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const dom = (verified) => ({ id: "dom_1", domain: "a.com.au", verified });

t("four steps in order", () => assert.deepEqual(STEPS.map((s) => s.key), ["domain", "verify", "scan", "plan"]));
t("progress is derived from facts", () => {
  assert.equal(currentStep({ domain: null, scanned: false, planChosen: false }), 0);
  assert.equal(currentStep({ domain: dom(false), scanned: false, planChosen: false }), 1);
  assert.equal(currentStep({ domain: dom(true), scanned: false, planChosen: false }), 2);
  assert.equal(currentStep({ domain: dom(true), scanned: true, planChosen: false }), 3);
  assert.equal(currentStep({ domain: dom(true), scanned: true, planChosen: true }), 4);
});
t("an unverified domain never counts as scanned or planned", () => assert.equal(currentStep({ domain: dom(false), scanned: true, planChosen: true }), 1));
t("stepState marks done, now, next", () => assert.deepEqual([0, 1, 2].map((i) => stepState(i, 1)), ["done", "now", "next"]));
t("pickDomain prefers an unverified domain, then the first", () => {
  assert.equal(pickDomain([]), null);
  assert.equal(pickDomain([{ verified: true, id: 1 }, { verified: false, id: 2 }]).id, 2);
  assert.equal(pickDomain([{ verified: true, id: 1 }]).id, 1);
});
t("dnsHost strips the zone", () => { assert.equal(dnsHost("_titanos-verify.a.com.au", "a.com.au"), "_titanos-verify"); assert.equal(dnsHost("x", "a.com.au"), "x"); });

const src = read("components/app/Onboarding.tsx"), model = read("components/app/onboardModel.ts"), css = read("components/app/Onboarding.module.css"), client = read("app/app/client.tsx"), index = read("portal-api/src/index.ts");
t("mounted in the owner client when no verified domain exists", () => assert.match(client, /domains && !domains\.length\) return <Onboarding \/>/));
t("only real routes are called", () => {
  assert.match(index, /path === "\/domains" && m === "GET"/); assert.match(index, /path === "\/domains" && m === "POST"/);
  assert.match(src, /call\(api, "GET", "\/domains"\)/); assert.match(src, /"GET", "\/billing"/);
});
t("no payment or model call from the onboarding code", () => {
  for (const f of [src, model]) { assert.doesNotMatch(f, /startCheckout|api\.stripe\.com|anthropic|openai|checkoutUrl/i); }
  assert.match(src, /href="\/order\/monitor"/);
});
t("copy buttons exist for the TXT record and the page has no dashes", () => {
  assert.match(src, /navigator\.clipboard\.writeText/); assert.match(src, /label="Value"/);
  for (const f of [src, model, css]) assert.doesNotMatch(f, /[–—]/);
});
t("progress is not kept in browser storage", () => assert.doesNotMatch(src + model, /localStorage|sessionStorage/));
console.log(`${passed} passed`);
