// node --experimental-strip-types scripts/test_connect.mjs
import { CONNECTORS, connectorState, requestMailto } from "../app/app/connect/connectors.ts";
let fails = 0;
const ok = (n, c) => { if (!c) { fails++; console.error("FAIL " + n); } };
import fs from "node:fs";
ok("signed-out link goes to /app/login", fs.readFileSync(new URL("../app/app/connect/client.tsx", import.meta.url), "utf8").includes('href="/app/login"'));
for (const c of CONNECTORS) ok(`${c.id} state`, c.real ? true : connectorState(c, 5) === "request");
const dom = CONNECTORS.find((c) => c.id === "domain");
ok("domain unverified", connectorState(dom, 0) === "not_connected");
ok("domain verified", connectorState(dom, 1) === "connected");
ok("only one real", CONNECTORS.filter((c) => c.real).length === 1);
ok("mailto", requestMailto(CONNECTORS[1], "kyle@titanos.tech").startsWith("mailto:kyle@titanos.tech?subject="));
ok("no dashes", !CONNECTORS.some((c) => /[–—]/.test(c.what)));
console.log(fails ? `${fails} FAILED` : "connect: all passed");
process.exit(fails ? 1 : 0);
