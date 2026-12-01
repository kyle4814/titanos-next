// Scan a domain and print what is open. Run: TITANOS_API_KEY=tk_... node --experimental-strip-types examples/scan.mjs example.com
// In your own project: import { TitanosClient } from "@titanos/sdk";
import { TitanosClient, TitanosError } from "../src/index.ts";

const domain = process.argv[2] ?? "example.com";
const client = new TitanosClient({ baseUrl: process.env.TITANOS_BASE_URL }); // key comes from TITANOS_API_KEY

try {
  let found;
  for await (const d of client.iterListDomains({ limit: 100 })) if (d.domain === domain) found = d;
  found ??= await client.addDomain({ domain });
  if (!found.verified) {
    const r = found.record;
    console.log(`${domain} is not verified. Publish this DNS record first: ${r.type} ${r.name} ${r.value}`);
  } else {
    const scan = await client.runScan(found.id);
    console.log(`${scan.domain}: level ${scan.level} (${scan.levelName}), ${scan.openFindings} open`);
    for (const f of scan.findings) console.log(`  ${f.state} ${f.check} ${f.detail}`);
  }
} catch (e) {
  if (e instanceof TitanosError) { console.error(`${e.code}: ${e.detail} (request ${e.requestId})`); process.exit(1); }
  throw e;
}
