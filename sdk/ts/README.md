# @titanos/sdk (TypeScript)

Typed client for the TITANOS API. No runtime dependencies; uses the platform `fetch` (Node 18 and later, browsers, Deno, Bun, Workers). Not yet published to npm: from a checkout, import `sdk/ts/src/index.ts` (Node 22.6+ with `--experimental-strip-types`, or your own bundler).

```ts
import { TitanosClient, TitanosError } from "@titanos/sdk";

const titanos = new TitanosClient({ apiKey: process.env.TITANOS_API_KEY });

const domain = await titanos.addDomain({ domain: "example.com.au" });
console.log(domain.record); // the DNS TXT record that proves you control it

const scan = await titanos.runScan(domain.id); // needs a verified domain
for (const f of scan.findings) console.log(f.state, f.check, f.detail);

for await (const f of titanos.iterListFindings({ state: "OPEN,REGRESSED" })) console.log(f.domain, f.check);

try {
  await titanos.fixFinding(domain.id, "SPF");
} catch (e) {
  if (e instanceof TitanosError && e.code === "insufficient_scope") console.error("key needs", e.needs);
  else throw e;
}
```

Options: `apiKey`, `baseUrl`, `timeoutMs` (30000), `maxRetries` (2), `maxRetryDelayMs` (30000), `fetch`. Per call: `{ idempotencyKey, signal }`.

Method signature rule: path parameters first, then the body, then a `query` object, then call options. Every method is documented with its route and required scope in `src/generated.ts`.

Examples: `examples/scan.mjs`, `examples/open_findings.mjs` (run against the mock server by the tests). Tests: `test/*.test.mjs`. Build to `dist/` with `npm run build` (TypeScript 5.7+); not done in this repository yet.
