import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import tools from "@/lib/agentTools.generated.json";
import { SNIPPETS, MCP_URL } from "./snippets";

// Docs for connecting an AI client to the TITANOS MCP door. noindex, like /agents, until the endpoint is deployed and a smoke receipt exists.
export const metadata: Metadata = {
  title: "Connect an AI client over MCP | TITANOS",
  description: "How to connect Claude, ChatGPT, Cursor, VS Code or any MCP client to TITANOS with an API key, and the tools it can call. Preview: built and tested locally.",
  alternates: { canonical: "https://titanos.tech/agents/connect" },
  robots: { index: false, follow: true },
};

const v1 = tools.tools.filter((t) => t.name.startsWith("titanos_"));
const legacy = tools.tools.filter((t) => !t.name.startsWith("titanos_"));

export default function ConnectPage() {
  return (
    <main>
      <PageHero
        badge="Preview"
        title="Connect an AI client"
        sub="TITANOS speaks MCP, so an assistant or an editor can list your domains, read findings, start a scan and fetch a report with an API key. Status: preview. The server is built and tested locally. It is not deployed yet, so no live key can be issued today and none of the clients below has been run against it."
      />
      <div className="pe-page">
        <section className="pe-section" aria-labelledby="mcp-steps">
          <div className="pe-section__head"><h2 id="mcp-steps">Three steps</h2></div>
          <div className="pe-card pe-card--pad"><ol className="pe-prose" style={{ maxWidth: "none", margin: 0, display: "grid", gap: 10 }}>
            <li>Create a key on the <a href="/app/keys">API keys page</a>. Tick only the scopes you need. A read-only assistant needs <code>domains:read</code>, <code>findings:read</code> and <code>reports:read</code>, and no <code>scans:run</code>. The key is shown once and we store only a hash.</li>
            <li>Put the key in an environment variable called <code>TITANOS_API_KEY</code>, then paste the snippet for your client below. The endpoint is <code>{MCP_URL}</code>.</li>
            <li>Ask your assistant something plain, such as &quot;which of my domains has an open email security finding?&quot; It calls the tools below. Each call returns a signed receipt.</li>
          </ol></div>
        </section>

        <section className="pe-section" aria-labelledby="mcp-clients">
          <div className="pe-section__head">
            <h2 id="mcp-clients">Connection snippets</h2>
            <p>Client names are listed so you know which setup to follow. TITANOS is not partnered with, endorsed by or tested on any of them yet. Client settings change, so treat each snippet as a starting point and check the client&apos;s own documentation.</p>
          </div>
          <div style={{ display: "grid", gap: 16 }}>
            {SNIPPETS.map((s) => (
              <div key={s.id} className="pe-card pe-card--pad" id={s.id}>
                <h3>{s.client}</h3>
                <p><strong>Where:</strong> {s.where}</p>
                <pre><code>{s.code}</code></pre>
                <p>{s.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pe-section" aria-labelledby="mcp-tools">
          <div className="pe-section__head">
            <h2 id="mcp-tools">The tools</h2>
            <p>Each tool does the same thing as the matching action in your TITANOS account, through the same code, so an assistant can never do more than you could. None of these costs credits. Every tool only sees the domains on the account that owns the key, and only verified domains.</p>
          </div>
          <div className="pe-table-wrap">
            <table>
              <thead><tr><th>Tool</th><th>What it does</th><th>Scope</th><th>Changes anything?</th></tr></thead>
              <tbody>
                {v1.map((t) => (
                  <tr key={t.name}>
                    <td><code>{t.name}</code></td><td>{t.description}</td><td><code>{t.scope}</code></td>
                    <td>{"annotations" in t && t.annotations && t.annotations.readOnlyHint === false ? "Starts a scan of public DNS records, nothing else" : "No, read only"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pe-prose">The older tools stay as they were: {legacy.map((t) => t.name).join(", ")}. See the <a href="/agents">agent door page</a> for those and for credits.</p>
        </section>

        <section className="pe-section" aria-labelledby="mcp-limits">
          <div className="pe-section__head"><h2 id="mcp-limits">What it does not do yet</h2></div>
          <div className="pe-card pe-card--pad"><ul className="pe-prose" style={{ maxWidth: "none", margin: 0, listStyle: "disc", display: "grid", gap: 10 }}>
            <li>No sign-in with OAuth, so clients that only offer a connector screen (the ChatGPT and Claude apps) cannot connect yet. Status: planned.</li>
            <li>No tool applies a fix. Fixes stay one tap in your account, where you see the exact change first. Status: planned, and when it arrives it will need an explicit confirmation from you.</li>
            <li>Limits: 60 tool calls a minute per key, and one manual scan per domain per minute.</li>
          </ul></div>
        </section>
      </div>
    </main>
  );
}
