// Static check for saas-07: keys, connect, shop and partner use the shared states and never render a raw error code.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
let fail = 0;
const t = (n, f) => { try { f(); console.log("ok  " + n); } catch (e) { fail++; console.log("FAIL " + n + ": " + e.message); } };
const pages = ["keys", "connect", "shop", "partner"];
for (const p of pages) {
  const src = read(`app/app/${p}/client.tsx`);
  const css = read(`app/app/${p}/${p}.module.css`);
  t(`${p}: imports EmptyState, Skeleton and ErrorState from the shared ui`, () => {
    const m = src.match(/import \{([^}]*)\} from "@\/components\/app\/ui"/);
    assert.ok(m, "no ui import");
    for (const n of ["EmptyState", "Skeleton", "ErrorState"]) assert.match(m[1], new RegExp("\\b" + n + "\\b"));
    for (const n of ["<EmptyState", "<Skeleton", "<ErrorState"]) assert.ok(src.includes(n), n + " not used");
  });
  t(`${p}: no raw error code rendered`, () => {
    assert.doesNotMatch(src, /\{\s*(e|err|error)\??\.(code|message|stack)\s*\}/);
    assert.doesNotMatch(src, /JSON\.stringify\(/);
    assert.doesNotMatch(src, /\b(e|err|error)\??\.code\b/);
  });
  t(`${p}: no em or en dashes`, () => { assert.doesNotMatch(src + css, /[–—]/); });
  t(`${p}: no hard-coded hex text colours beyond existing fallbacks`, () => { assert.doesNotMatch(css, /color:\s*#[0-9a-f]{3,6}\b/i); });
}
t("keys: secret in mono pre with copy button, revoke confirm names the key", () => {
  const s = read("app/app/keys/client.tsx");
  assert.match(s, /<pre className=\{css\.secret\}/); assert.match(s, /Copy key/);
  assert.match(s, /Yes, revoke \{name\}/); assert.doesNotMatch(s, /window\.confirm/);
  assert.doesNotMatch(s, /<input readOnly/);
});
t("keys, partner: every input has a visible label and 16px font", () => {
  for (const p of ["keys", "partner"]) { const s = read(`app/app/${p}/client.tsx`); assert.doesNotMatch(s, /<input[^>]*aria-label=/); assert.match(read(`app/app/${p}/${p}.module.css`), /font-size: 16px/); }
});
t("shop: buy button names the product and is 44px", () => { assert.match(read("app/app/shop/client.tsx"), /Buy \$\{i\.name\}/); assert.match(read("app/app/shop/shop.module.css"), /min-height: 44px/); });
if (fail) { console.log(fail + " failed"); process.exit(1); }
console.log("all passed");
