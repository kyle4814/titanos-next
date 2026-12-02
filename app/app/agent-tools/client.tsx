"use client";

import "@/app/app/portal.css";
import css from "./agenttools.module.css";

import { useCallback, useEffect, useState } from "react";
import { browserApi, errorText } from "@/lib/portal";
import { SITE } from "@/lib/config";
import { fetchCredits, fetchTools } from "@/lib/agenttools";
import { BYOK_NOTE, EXAMPLE_LABEL, RATE_FALLBACK, creditBar, mapPacks, mapTools, mcpSnippet, type PackRow, type ToolRow } from "./model";

type State =
  | { s: "loading" }
  | { s: "error"; msg: string }
  | { s: "ready"; tools: ToolRow[]; packs: PackRow[]; rate: string; balance: number | null; creditsErr: string | null };

export default function AgentToolsClient() {
  const [st, setSt] = useState<State>({ s: "loading" });
  const [copied, setCopied] = useState(false);
  const load = useCallback(async () => {
    setSt({ s: "loading" });
    const api = browserApi();
    try {
      const t = await fetchTools(api);
      let balance: number | null = null, creditsErr: string | null = null;
      try { const c = await fetchCredits(api); balance = c && typeof c.balance === "number" ? c.balance : null; } catch (e) { creditsErr = errorText(e); }
      setSt({ s: "ready", tools: mapTools(t.tools), packs: mapPacks(t.creditPacks), rate: typeof t.creditRate === "string" ? t.creditRate : RATE_FALLBACK, balance, creditsErr });
    } catch (e) {
      setSt({ s: "error", msg: typeof navigator !== "undefined" && navigator.onLine === false ? "You look offline. Check the connection and try again." : errorText(e) });
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const snippet = mcpSnippet(SITE.API_BASE_URL);
  const copy = async () => { try { await navigator.clipboard.writeText(snippet); setCopied(true); } catch { setCopied(false); } };

  return (
    <main className="pp-main" id="main">
      <p className={css.eyebrow}>Tools</p>
      <h1>Agent tools</h1>
      <p className={css.lede}>The tools an AI agent can call on your account through the agent door, and what each one costs.</p>

      {st.s === "loading" && <div role="status" className={css.skel}><span className={css.vh}>Loading</span></div>}
      {st.s === "error" && (
        <section role="alert" className={css.err}>
          <h2>We could not load this</h2>
          <p>{st.msg}</p>
          <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={load}>Try again</button>
        </section>
      )}
      {st.s === "ready" && (<>
        <section className={css.card} aria-label="Credits">
          <div className={css.head}><h2>Credits</h2><span className={css.example}>{EXAMPLE_LABEL}</span></div>
          <CreditBlock balance={st.balance} packs={st.packs} err={st.creditsErr} />
          <p className={css.caption}>{st.rate}. {EXAMPLE_LABEL} rate and prices, not final.</p>
          {st.packs.length > 0 && (
            <ul className={css.packs} aria-label="Credit packs">
              {st.packs.map((p) => <li key={p.id}>{p.label} <span className={css.example}>{EXAMPLE_LABEL}</span></li>)}
            </ul>
          )}
          <p className={css.caption}>{BYOK_NOTE}</p>
        </section>

        <section aria-label="Tools" className={css.stack}>
          <h2>Tools ({st.tools.length})</h2>
          {st.tools.length === 0 && <div className={css.empty}><h3>No tools listed</h3><p>The tool list came back empty. Try again in a moment.</p></div>}
          {st.tools.map((t) => (
            <article key={t.name} className={css.card} data-tool={t.name}>
              <div className={css.head}>
                <h3>{t.title}</h3>
                <span className={css.pills}>
                  {t.modelBacked && <span className={css.pill}>MODEL BACKED</span>}
                  {t.proven && <span className={`${css.pill} ${css.proven}`}>PROVEN</span>}
                </span>
              </div>
              <p>{t.description}</p>
              <dl className={css.facts}>
                <div><dt>Name</dt><dd><code>{t.name}</code></dd></div>
                <div><dt>Scope</dt><dd><code>{t.scope}</code></dd></div>
                <div><dt>Cost</dt><dd>{t.creditsLabel}{t.credits > 0 && <> <span className={css.example}>{EXAMPLE_LABEL}</span></>}</dd></div>
              </dl>
            </article>
          ))}
        </section>

        <section className={css.card} aria-label="Connect an agent">
          <h2>Connect an agent</h2>
          <p>Add this to an MCP client. Replace <code>YOUR_API_KEY</code> with a key from <a href="/app/keys">API keys</a>. We never show a real key here.</p>
          <pre className={css.code} tabIndex={0} aria-label="MCP connection snippet"><code>{snippet}</code></pre>
          <div className={css.actions}><button className="pe-btn pe-btn--dark pe-btn--sm" onClick={copy}>{copied ? "Copied" : "Copy snippet"}</button></div>
          <p className={css.caption}>The agent door is not deployed to production yet, so this address may not answer until it is.</p>
        </section>
      </>)}
    </main>
  );
}

function CreditBlock({ balance, packs, err }: { balance: number | null; packs: PackRow[]; err: string | null }) {
  const bar = creditBar(balance, packs);
  if (err) return <p role="alert" className={css.caption}>Your balance could not be read: {err}</p>;
  if (balance === null || !bar) return <p className={css.caption}>Sign in to see your credit balance. <a href="/app/login">Sign in</a></p>;
  return (
    <div>
      <p className={css.big}>{balance.toLocaleString("en-AU")} <span className={css.unit}>credits</span></p>
      <div className={css.bar} role="img" aria-label={`${balance} credits, bar scaled to the largest pack of ${bar.scale.toLocaleString("en-AU")} credits`}>
        <span className={css.fill} style={{ width: `${bar.pct}%` }} />
      </div>
      <p className={css.caption}>Bar is scaled to the largest pack on offer ({bar.scale.toLocaleString("en-AU")} credits).</p>
    </div>
  );
}
