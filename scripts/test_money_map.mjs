// test_money_map.mjs - buy CTAs on marketing pages agree with the portal catalogue (docs/MONEY_MAP.md).
// Guards: a ?tier / ?plan link preselects that product; catalogue products are not sold through loose Stripe links;
// every order link on /pricing points at a real route and a real catalogue id; the legacy Monitor POST is not called.
import { readFileSync, existsSync } from "node:fs";
import { pickProduct } from "../lib/orderPick.ts";

let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log(`${c ? "PASS" : "FAIL"} ${m}`); };
const R = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

const ai = ["ai_growth", "ai_ops", "ai_embedded"], leads = ["leads_starter", "leads_growth", "leads_campaign", "leads_retainer"], mon = ["monitor_monthly", "monitor_annual"];
ok(pickProduct(ai, "?tier=embedded") === "ai_embedded", "tier=embedded preselects ai_embedded");
ok(pickProduct(ai, "?tier=ops") === "ai_ops", "tier=ops preselects ai_ops");
ok(pickProduct(leads, "?tier=retainer") === "leads_retainer", "tier=retainer preselects leads_retainer");
ok(pickProduct(mon, "?plan=annual") === "monitor_annual", "plan=annual preselects monitor_annual");
ok(pickProduct(mon, "?product=monitor_annual") === "monitor_annual", "exact id works");
ok(pickProduct(ai, "?tier=nope") === "ai_growth" && pickProduct(ai, "") === "ai_growth", "unknown or missing falls back to the first product");
ok(pickProduct(ai, "?tier=ai_") === "ai_growth", "a bare prefix never matches by accident");

// Every order link on /pricing resolves to a route and, where it has a ?tier / ?plan, to a catalogue id.
const pricing = R("app/pricing/page.tsx");
const cat = R("portal-api/src/catalogue.ts");
const ids = new Set([...cat.matchAll(/^\s{2}(\w+): \{ id:/gm)].map((m) => m[1]));
const links = [...pricing.matchAll(/href: "(\/[^"]+)"/g)].map((m) => m[1]);
ok(links.length >= 9, `pricing page has order links (${links.length})`);
for (const l of links) {
  const [path, q] = l.split("?");
  ok(existsSync(new URL(`../app${path}/page.tsx`, import.meta.url)), `route exists for ${l}`);
  if (path.startsWith("/order/")) {
    const group = { ai, leads, compliance: ["compliance_pack"], monitor: mon }[path.split("/")[2]];
    const pick = pickProduct(group, "?" + (q ?? ""));
    ok(ids.has(pick), `${l} resolves to catalogue id ${pick}`);
    if (q) ok(pick !== group[0] || /growth|starter|monthly/.test(q), `${l} is not silently the default product`);
  }
}

// The compliance pack is a catalogue product: its offer page must go through /order/compliance, not the Stripe link.
ok(/"privacy-essential-eight-pack": "\/order\/compliance"/.test(R("app/offers/[slug]/page.tsx")), "offer privacy-essential-eight-pack buys via /order/compliance");
const btn = R("components/MonitorCheckoutButton.tsx");
ok(!/fetch\(/.test(btn), "Monitor buttons do not POST to the legacy API");
const mp = R("app/monitor/page.tsx");
ok(!/ENQUIRE FIRST/.test(mp), "no 'enquire' label on a link that opens checkout");

console.log(`== test_money_map: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
