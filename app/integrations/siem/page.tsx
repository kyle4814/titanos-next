import type { Metadata } from "next";
import Link from "next/link";
import { withSeo } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { article, breadcrumbs, faqPage } from "@/lib/jsonld";
import { Crumbs, Faq } from "@/components/integrations/GuideView";
import "@/components/home-redesign/home-redesign.css";
import "@/components/integrations/integrations.css";

const TITLE = "Send TITANOS findings to your SIEM: JSON lines, CEF, Splunk and Sentinel";
const DESC = "Pull TITANOS email security events as JSON lines or CEF with an API key and a cursor, or have them pushed to Splunk HEC or Microsoft Sentinel. Exact status for each route.";
const REVIEWED = "2026-12-01";
const REVIEWED_LABEL = "1 December 2026";

export const metadata: Metadata = withSeo("/integrations/siem", {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://titanos.tech/integrations/siem" },
  robots: { index: false, follow: true },
});

const STATUS: { route: string; how: string; status: string; note: string }[] = [
  { route: "Pull feed (JSON lines or CEF)", how: "GET /v1/siem/feed with an API key that has the siem:read scope", status: "Not live. Works through the API once the API is deployed and the event stream is switched on", note: "Built and tested against simulated data. Any collector that can poll an HTTP URL with a Bearer header can read it." },
  { route: "Splunk HEC push", how: "TITANOS posts batches to your Splunk HTTP Event Collector", status: "Planned as a native integration", note: "Built and tested against a simulated Splunk server. Not yet tested against a real Splunk Cloud stack, so we do not call it live." },
  { route: "Microsoft Sentinel push", how: "TITANOS posts to the Logs Ingestion API of your own data collection rule", status: "Planned as a native integration", note: "Built and tested against a simulated Microsoft sign-in and ingestion endpoint. Not yet tested in a real Azure tenant." },
  { route: "Generic push (NDJSON or CEF)", how: "TITANOS posts batches to an HTTPS URL you give us", status: "Not live. Works through the generic layer once the API is deployed and the event stream is switched on", note: "Built and tested against simulated data only. For any collector with an HTTPS inbound endpoint." },
  { route: "Syslog", how: "A small forwarder you run inside your network reads the pull feed and writes syslog", status: "Not live. Works through the pull feed once that is live", note: "TITANOS itself does not send syslog. A cloud worker cannot send UDP, so the forwarder is the honest route." },
];

const CEF_ROWS: [string, string][] = [
  ["CEF header", "CEF:0|TITANOS|Monitor|1|<event type>|<plain name>|<severity 0 to 10>"],
  ["rt", "Event time in epoch milliseconds"],
  ["dvchost", "The domain the event is about"],
  ["cs1 (check) and cs2 (state)", "The check, for example dmarc, and its state, for example FAIL"],
  ["cs3 (account)", "Your TITANOS account id"],
  ["cn1 (seq)", "The cursor position of the event, so a CEF-only reader can still resume"],
  ["externalId", "The event id. Delivery is at least once, so dedupe on this"],
  ["request", "Link to the proof for the finding"],
  ["msg", "The finding detail"],
];

const FAQ = [
  { q: "Which events are in the feed?", a: "The same events as the TITANOS API: finding opened, fixed and regressed, scan completed, fixes applied or undone, reports ready, and key and connection audit events. Billing events are not in the SIEM feed." },
  { q: "Will I get an event twice?", a: "Possibly. Delivery is at least once. Every event carries a stable id (externalId in CEF, id in JSON lines), so your SIEM can drop repeats. The cursor never moves backwards and never skips an event." },
  { q: "Does my private Splunk reach us?", a: "TITANOS can only post to a public HTTPS address. A Splunk on a private network is not reachable from our side. Use the pull feed with a collector inside your network, or the syslog forwarder." },
  { q: "What do you store about my SIEM?", a: "The destination address and a label, in plain form. The HEC token, the Entra client secret and any authorisation header are encrypted before they are stored, are never shown again and never appear in an error message." },
  { q: "Which Microsoft permissions does Sentinel push need?", a: "You create the table, the data collection rule and an app registration in your own Microsoft tenant, and give that app the Monitoring Metrics Publisher role on the rule. TITANOS holds only the app's client secret that you paste in." },
];

const CODE_CURL = `curl -H "Authorization: Bearer $TITANOS_KEY" \\
  "https://titanos.tech/api/portal/v1/siem/feed?format=jsonl&after_seq=0&limit=1000"`;
const CODE_FWD = `TITANOS_KEY=tk_... SYSLOG_HOST=siem.internal.example SYSLOG_PROTO=tls \\
  node titanos-siem-forward.mjs`;

export default function SiemPage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Integrations", path: "/integrations" },
    { name: "SIEM export", path: "/integrations/siem" },
  ];
  return (
    <main>
      <JsonLd data={article({ path: "/integrations/siem", headline: TITLE, description: DESC, datePublished: REVIEWED, dateModified: REVIEWED })} />
      <JsonLd data={faqPage(FAQ)} />
      <JsonLd data={breadcrumbs(trail)} />
      <div className="ig-page">
        <div className="ig-wrap">
          <Crumbs trail={trail} />
          <h1>{TITLE}</h1>
          <p className="ig-meta">By <Link href="/about">Kyle Deligny</Link>, Titanos, Brisbane. Last reviewed {REVIEWED_LABEL}.</p>
          <p>
            If your business or your clients run a SIEM, the TITANOS findings can land in it next to everything else. The design is that each time a scan opens a finding, proves one fixed or sees one come back, TITANOS writes an event, and you read those events as a feed or have us post them to Splunk, Microsoft Sentinel or any HTTPS collector. None of this is live today: the code is built and tested against simulated data, the API is not deployed and the event stream is not switched on. The table says what each route needs before it works.
          </p>
          <p>
            TITANOS is not affiliated with or endorsed by Splunk, Microsoft or any other vendor named here. The names are used only to say what the feed can be read by.
          </p>

          <h2>What works, and how we know</h2>
          <div className="ig-table-wrap">
            <table className="ig-table">
              <thead><tr><th scope="col">Route</th><th scope="col">How it works</th><th scope="col">Status as at {REVIEWED_LABEL}</th><th scope="col">What we have tested</th></tr></thead>
              <tbody>
                {STATUS.map((s) => (
                  <tr key={s.route}><td>{s.route}</td><td>{s.how}</td><td>{s.status}</td><td>{s.note}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            We will move Splunk and Sentinel from planned to live only after a successful run against a real tenant, and we will date that change here.
          </p>

          <h2>The pull feed</h2>
          <p>
            Create an API key with the siem:read scope on the keys page. Then ask for events after a cursor. Each response has up to 10,000 lines or 5 MB, whichever is smaller. The header x-next-seq is the cursor for your next request, and x-has-more says whether to ask again straight away. Each key may call the feed once every 10 seconds.
          </p>
          <pre style={{ overflowX: "auto", padding: "12px 14px", background: "rgba(127,127,127,.12)", borderRadius: 8, fontSize: 13 }}><code>{CODE_CURL}</code></pre>
          <p>
            Use format=jsonl for one JSON object per line (the default) or format=cef for ArcSight Common Event Format lines. Both are plain text and safe to feed line by line to a log shipper. Fields that come from the outside world, such as domain names and DNS record text, are length limited and have control characters removed and CEF delimiters escaped, so a hostile record cannot forge a field or a second event.
          </p>
          <h3>What a CEF line carries</h3>
          <div className="ig-table-wrap">
            <table className="ig-table">
              <thead><tr><th scope="col">Field</th><th scope="col">Meaning</th></tr></thead>
              <tbody>{CEF_ROWS.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody>
            </table>
          </div>
          <p>
            Severity is 8 for a failing finding that opens or returns, 5 for a warning, 4 for key events, 6 for DNS changes and 1 for a fix or a completed scan.
          </p>

          <h2>Push to Splunk or Sentinel</h2>
          <p>
            Add a destination on your account. For Splunk you give the HEC address of your Splunk Cloud stack and a HEC token. For Sentinel you give the ingestion endpoint of your data collection endpoint, the data collection rule id, the stream name, your Microsoft tenant id and the id and secret of an app registration you created. TITANOS sends batches of up to 500 events or 1 MB, moves its cursor forward only after your side answers with a success code, and tries the same batch again after a failure, waiting longer each time. A destination is capped at five per account and you can pause or delete it at any time.
          </p>
          <p>
            For Sentinel we publish the table definition and a data collection rule template in the integrations/siem/sentinel folder of the TITANOS repository. You deploy them in your own tenant, so TITANOS never has access beyond the one rule you point us at.
          </p>

          <h2>Syslog and collectors inside your network</h2>
          <p>
            For a SIEM that only takes syslog, or sits on a private network, run the open forwarder. It is one file with no dependencies. It polls the pull feed from inside your network and writes RFC 5424 syslog over TLS or UDP.
          </p>
          <pre style={{ overflowX: "auto", padding: "12px 14px", background: "rgba(127,127,127,.12)", borderRadius: 8, fontSize: 13 }}><code>{CODE_FWD}</code></pre>
          <p>
            It keeps its place in a small state file, so a restart neither skips nor repeats events beyond the at least once rule. Collectors such as Logstash, Graylog, Wazuh and Elastic Agent can poll the same URL with their own HTTP input. We have not yet tested those collectors against the feed, so we give no recipe for them beyond the URL, the header and the cursor rule above.
          </p>

          <h2>Questions</h2>
          <Faq items={FAQ} />
        </div>
      </div>
    </main>
  );
}
