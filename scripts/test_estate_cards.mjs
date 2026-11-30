// Static checks: the estate domain list collapses to cards on phones and keeps verify + add-domain flows.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const css = readFileSync("app/app/estate/estate.module.css", "utf8");
const dom = readFileSync("app/app/estate/domains.tsx", "utf8");
const cli = readFileSync("app/app/estate/client.tsx", "utf8");
assert.match(css, /@media \(max-width: 719px\)[\s\S]*display: block/, "phone breakpoint stacks rows");
assert.match(dom, /Group<\/span>/); assert.match(dom, /Grade<\/span>/); assert.match(dom, /Findings<\/span>/);
assert.match(dom, /onVerify\(a\)/, "verify button kept");
assert.match(cli, /<DomainList/); assert.doesNotMatch(cli, /<table/, "no clipping table in client");
assert.match(cli, /Add a domain/); assert.match(cli, /ent\.addAsset/);
console.log("estate cards: 7 checks passed");
