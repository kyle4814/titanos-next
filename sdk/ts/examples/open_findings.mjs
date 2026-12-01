// List every open or regressed finding across the account, newest page by page.
import { TitanosClient } from "../src/index.ts";

const client = new TitanosClient({ baseUrl: process.env.TITANOS_BASE_URL });
let n = 0;
for await (const f of client.iterListFindings({ state: "OPEN,REGRESSED", limit: 100 })) {
  n++;
  console.log(`${f.domain}\t${f.check}\t${f.state}\t${f.detail}`);
}
console.log(`${n} finding(s)`);
