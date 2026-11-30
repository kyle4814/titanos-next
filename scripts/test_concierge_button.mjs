// Concierge button: source-level checks (no model call, no new network, seat wired, dialog a11y, test mount on the shell).
import fs from "node:fs";
const root = new URL("..", import.meta.url).pathname;
const rd = (p) => fs.readFileSync(root + p, "utf8");
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log("FAIL " + n); } };
const b = rd("components/app/ConciergeButton.tsx"), c = rd("components/Concierge.tsx"), css = rd("components/app/ConciergeButton.module.css");
t("button renders the existing Concierge", /import Concierge from "@\/components\/Concierge"/.test(b) && /<Concierge seat=\{seat\}/.test(b));
t("no fetch, no model SDK in the button", !/\bfetch\(|anthropic|openai|XMLHttpRequest/i.test(b));
t("default seat is owner", /seat = "owner"/.test(b));
t("Concierge takes a seat prop, default guest", /seat = "guest"/.test(c) && /\(q, seat\)/.test(c) && !/\(q, "guest"\)/.test(c));
t("dialog semantics and Escape close", /role="dialog"/.test(b) && /aria-modal/.test(b) && /"Escape"/.test(b));
t("touch targets 44px+", /min-height: 48px/.test(css) && /min-height: 44px/.test(css));
t("sits above the sticky book bar", /bottom: calc\(84px/.test(css));
console.log(`concierge_button: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
