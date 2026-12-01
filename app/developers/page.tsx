import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import spec from "@/lib/openapi_v1.json";

// Developer documentation, rendered from the same OpenAPI 3.1 file the API serves (lib/openapi_v1.json is generated from
// portal-api/src/api/spec.ts; a test fails on drift). noindex until the API is deployed: today it is built and tested, not live.
export const metadata: Metadata = {
  title: "TITANOS API for developers | TITANOS",
  description: "The REST API v1 for TITANOS: scoped keys, domains, scans, findings with proof, one-tap fixes and reports, described by one OpenAPI 3.1 file.",
  alternates: { canonical: "https://titanos.tech/developers" },
  robots: { index: false, follow: true },
};

type Param = { name: string; in: string; required?: boolean; description?: string; schema?: { type?: string | string[]; enum?: string[] } };
type Op = { operationId: string; tags: string[]; summary: string; description: string; parameters?: Param[]; requestBody?: unknown; responses: Record<string, { $ref?: string; description?: string }>; "x-scopes": string[]; "x-rate-class": string };
const ERRORS = spec.components.responses as unknown as Record<string, { description: string }>;
const METHODS = ["get", "post"] as const;

const ops: { method: string; path: string; op: Op }[] = [];
for (const [path, item] of Object.entries(spec.paths as unknown as Record<string, Record<string, Op>>))
  for (const m of METHODS) if (item[m]) ops.push({ method: m.toUpperCase(), path: "/v1" + path, op: item[m] });
const tags = spec.tags.map((t) => t.name);
const typeOf = (p: Param): string => { const t = p.schema?.type; return Array.isArray(t) ? t.join(" or ") : t ?? "string"; };
const curl = (method: string, path: string) =>
  `curl ${method === "GET" ? "" : `-X ${method} `}-H "Authorization: Bearer $TITANOS_KEY" \\\n  "https://titanos.tech/api/portal${path.replace("{id}", "DOMAIN_ID").replace("{check}", "SPF").replace("{fixId}", "FIX_ID")}"`;
const statusOf = (r: { $ref?: string; description?: string }) => r.description ?? (r.$ref ? ERRORS[r.$ref.split("/").pop()!]?.description : "") ?? "";

export default function DevelopersPage() {
  return (
    <main>
      <PageHero
        badge="REST API v1"
        title="Build on TITANOS"
        sub="Read your email security posture and act on it from your own tools. The same engine the app uses, scoped keys, one OpenAPI 3.1 file. Status: built and tested locally. The live endpoint is not deployed yet, so no key can call it today."
      />
      <div className="pe-page">
        <section className="pe-section" aria-labelledby="dev-start">
          <div className="pe-section__head">
            <h2 id="dev-start">Start here</h2>
            <p>Four steps, once the API is live.</p>
          </div>
          <div className="pe-card pe-card--pad"><ol className="pe-prose" style={{ maxWidth: "none", margin: 0, display: "grid", gap: 10 }}>
            <li>Create a key on the <a href="/app/keys">API keys page</a>. Pick a preset (read only, monitor, automation) or tick the scopes you need. Add a name, an expiry, a domain list or an address list if you want the key tighter. The key is shown once and we keep only a hash.</li>
            <li>Send it as <code>Authorization: Bearer tk_...</code>. A key works only for the account that made it.</li>
            <li>Add a domain with <code>POST /v1/domains</code>, publish the TXT record it returns, then <code>POST /v1/domains/{"{id}"}/verify</code>. Nothing is scanned until the record is read from public DNS.</li>
            <li>Run <code>POST /v1/domains/{"{id}"}/scans</code>, then read <code>GET /v1/domains/{"{id}"}/findings</code> for every finding and the proof behind it.</li>
          </ol></div>
          <pre className="pe-prose" style={{ maxWidth: "none", overflowX: "auto" }}>{curl("GET", "/v1/me")}</pre>
          <p>The machine-readable description is the OpenAPI 3.1 file: <a href="/openapi/titanos.v1.json">download it</a> now, or fetch <code>/api/portal/v1/openapi.json</code> from the API once it is deployed. Generate a client in any language from it.</p>
        </section>

        <section className="pe-section" aria-labelledby="dev-rules">
          <div className="pe-section__head"><h2 id="dev-rules">How the API behaves</h2></div>
          <div className="pe-card pe-card--pad"><ul className="pe-prose" style={{ maxWidth: "none", margin: 0, listStyle: "disc", display: "grid", gap: 10 }}>
            <li><strong>Scopes.</strong> Each operation needs one scope. A call without it is a 403 <code>insufficient_scope</code> that names the scope it needs. An agent-door key (catalogue, scans, credits) cannot call the REST routes except the two account reads.</li>
            <li><strong>Errors.</strong> Every error is <code>application/problem+json</code> with a stable <code>code</code> and a <code>request_id</code> that matches the <code>x-request-id</code> header. Quote the request id if you contact us.</li>
            <li><strong>Pages.</strong> Lists return <code>{"{ data, next_cursor }"}</code>. Pass <code>next_cursor</code> back as <code>?cursor=</code>. <code>?limit=</code> is 1 to 100, default 25.</li>
            <li><strong>Retries.</strong> Every write accepts an <code>Idempotency-Key</code> header. The same key and request returns the first answer. The same key with a different request is a 422. Only a successful answer is kept, for 24 hours.</li>
            <li><strong>Limits.</strong> Per 60 second window: 600 reads, 60 writes, 10 scans. A 429 carries <code>Retry-After</code>, and every answer carries <code>RateLimit-Limit</code>, <code>RateLimit-Remaining</code> and <code>RateLimit-Reset</code>. The count is kept per server instance, so treat the numbers as a floor.</li>
            <li><strong>Safer keys.</strong> A key can expire, can be limited to some of your domains, and can be limited to certain caller addresses. Key creation and revoking need you signed in, never another key, so a leaked key cannot mint a stronger one.</li>
            <li><strong>Changes.</strong> New fields and new endpoints are not breaking, so ignore fields you do not recognise. A breaking change would ship as a new version, and the old version would stay available for a notice period that we would publish first.</li>
            <li><strong>Read only until you say so.</strong> TITANOS reads public DNS. A fix changes a record only through a DNS connection you have approved, and every fix can be undone.</li>
          </ul></div>
        </section>

        <section className="pe-section" aria-labelledby="dev-scopes">
          <div className="pe-section__head"><h2 id="dev-scopes">Not in v1 yet</h2></div>
          <div className="pe-card pe-card--pad"><p className="pe-prose" style={{ maxWidth: "none", margin: 0 }}>Events and webhooks, chat and ticket notifiers, SIEM export, DNS provider connections, bulk export and import, and the client-tenant view for partners are designed but not built. Their scopes can be put on a key today so keys stay valid when each ships, but no route accepts them yet, and the <a href="/integrations">integrations list</a> says so for each one.</p></div>
        </section>

        {tags.filter((t) => ops.some((o) => o.op.tags[0] === t)).map((tag) => (
          <section className="pe-section" key={tag} aria-labelledby={`dev-${tag}`}>
            <div className="pe-section__head"><h2 id={`dev-${tag}`}>{tag}</h2></div>
            {ops.filter((o) => o.op.tags[0] === tag).map(({ method, path, op }) => (
              <article className="pe-card pe-card--pad" key={op.operationId} id={op.operationId} style={{ display: "grid", gap: 12, marginBottom: 14 }}>
                <h3 style={{ margin: 0 }}><code>{method} {path}</code></h3>
                <p style={{ margin: 0 }}><strong>{op.summary}.</strong> {op.description}</p>
                <p style={{ margin: 0 }}>Scope <code>{op["x-scopes"][0]}</code>. Rate class <code>{op["x-rate-class"]}</code>. Operation id <code>{op.operationId}</code>.</p>
                {(op.parameters ?? []).filter((p) => p.name !== "Idempotency-Key").length > 0 && (
                  <div className="pe-table-wrap"><table>
                    <thead><tr><th>Parameter</th><th>In</th><th>Type</th><th>What it is</th></tr></thead>
                    <tbody>{(op.parameters ?? []).filter((p) => p.name !== "Idempotency-Key").map((p) => (
                      <tr key={p.name}><td><code>{p.name}</code>{p.required ? " (required)" : ""}</td><td>{p.in}</td><td>{typeOf(p)}</td><td>{p.description}</td></tr>
                    ))}</tbody>
                  </table></div>
                )}
                <div className="pe-table-wrap"><table>
                  <thead><tr><th>Status</th><th>Meaning</th></tr></thead>
                  <tbody>{Object.entries(op.responses).map(([code, r]) => (<tr key={code}><td><code>{code}</code></td><td>{statusOf(r)}</td></tr>))}</tbody>
                </table></div>
                <pre style={{ margin: 0, overflowX: "auto" }}>{curl(method, path)}</pre>
              </article>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
