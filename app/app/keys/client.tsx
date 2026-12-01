"use client";

import "@/app/app/portal.css";
import css from "./keys.module.css";

import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import { browserApi, call, signedIn } from "@/lib/portal";
import { SITE } from "@/lib/config";
import { Card, EmptyState, ErrorState, Skeleton } from "@/components/app/ui";
import { CAP_DEFAULTS, CAP_MAX, KeysController, SCOPE_IDS, SCOPE_LABELS } from "@/lib/keysPage";

const num = (v: string) => (v.trim() === "" ? undefined : Number(v));

export default function KeysClient() {
  const ctl = useMemo(() => new KeysController((m, p, b) => call(browserApi(), m, p, b as any), SITE.KYLE_EMAIL, () => signedIn(browserApi())), []);
  const s = useSyncExternalStore(ctl.subscribe, ctl.getState, ctl.getState);
  const [scopes, setScopes] = useState<string[]>(["catalogue:read"]);
  const [daily, setDaily] = useState(String(CAP_DEFAULTS.daily));
  const [total, setTotal] = useState(String(CAP_DEFAULTS.total));
  const [copied, setCopied] = useState(false);
  useEffect(() => { ctl.load(); return () => ctl.dismissFresh(); }, [ctl]); // leaving the page forgets the secret
  const toggle = (id: string) => setScopes((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));
  const copy = async () => { if (s.fresh) { try { await navigator.clipboard.writeText(s.fresh.secret); setCopied(true); } catch { setCopied(false); } } };

  return (
    <main className="pp-main pp-main--narrow">
      <h1>API keys</h1>
      <p>Keys let software call TITANOS on your account, for example an AI agent using the <a href="/agents">agent door</a>. Each key has its own permissions and its own spending limit. Credits are priced at an example rate of AU$0.01 each until pricing is final.</p>
      {s.message && s.status !== "error" && <p role="status" className={css.status}>{s.message}</p>}
      {(s.status === "loading" || s.status === "idle") && <Skeleton count={3} height={120} />}
      {s.status === "error" && <ErrorState message={s.message || "We could not load your keys."} onRetry={() => ctl.load()} />}
      {s.status === "signedout" && <EmptyState title="Sign in to manage your keys" body={<>Sign in from any <a href="/order/monitor">order page</a> and your keys appear here.</>} />}
      {s.status === "closed" && <div data-state="closed"><EmptyState title="API keys are not open yet" body="Nothing has been created and nothing can be spent." /></div>}
      {s.status === "ready" && (<>
        {s.fresh && (
          <section aria-label="New key" className={`${css.card} ${css.live}`}>
            <h2>Your new key</h2>
            <p>Copy it now. For your safety we keep only a fingerprint, so we cannot show it again.</p>
            <pre className={css.secret} aria-label="New API key" tabIndex={0}>{s.fresh.secret}</pre>
            <div className={css.actions}>
              <button className="pe-btn pe-btn--gold pe-btn--sm" onClick={copy}>{copied ? "Copied" : "Copy key"}</button>
              <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => { setCopied(false); ctl.dismissFresh(); }}>I have saved it</button>
            </div>
            <p role="status" className={css.note}>{copied ? "Copied to your clipboard." : "Not copied yet."}</p>
          </section>
        )}
        <section className={css.stack} aria-label="Your keys">
          <h2>Your keys</h2>
          {s.keys.length === 0 && <EmptyState title="No keys yet" body="Create one below. Each key has its own permissions and spending limit." />}
          {s.keys.map((k) => (
            <div key={k.id} data-key-id={k.id} data-revoked={k.revoked} className={`${css.card} ${k.revoked ? css.revoked : ""}`}>
              <div className={css.head}>
                <code className={css.prefix}>{k.prefix ?? "(older key)"}</code>
                <span className={`${css.pill} ${k.revoked ? css.pillOff : css.pillOn}`}>{k.revoked ? "revoked" : "active"}</span>
              </div>
              <p className={css.meta}>Created {new Date(k.createdAt).toLocaleDateString("en-AU")}</p>
              <div className={css.chips} aria-label="Permissions">
                {k.scopes.length === 0 && <span className={css.chip}>No permissions</span>}
                {k.scopes.map((x) => <span key={x} className={css.chip}>{SCOPE_LABELS[x] ?? x}</span>)}
              </div>
              <Meter label="Spent today" used={k.spentToday} cap={k.capDaily} />
              <Meter label="Spent in total" used={k.spentTotal} cap={k.capTotal} />
              {!k.revoked && <CapForm k={k} name={k.prefix ?? "this older key"} onSave={(c) => ctl.setCaps(k.id, c)} onRevoke={() => ctl.revoke(k.id)} />}
            </div>
          ))}
        </section>
        <section className={css.stack} aria-label="Create a key">
          <h2>Create a key</h2>
          <fieldset className={css.card} style={{ margin: 0 }}>
            <legend className={css.legend}>Permissions</legend>
            {SCOPE_IDS.map((id) => (<label key={id} className={css.perm}><input type="checkbox" checked={scopes.includes(id)} onChange={() => toggle(id)} /> {SCOPE_LABELS[id]}</label>))}
          </fieldset>
          <div className={css.caps}>
            <label htmlFor="key-daily">Daily limit (credits)<input id="key-daily" inputMode="numeric" aria-describedby="key-limits-help" value={daily} onChange={(e) => setDaily(e.target.value)} /></label>
            <label htmlFor="key-total">Total limit (credits)<input id="key-total" inputMode="numeric" aria-describedby="key-limits-help" value={total} onChange={(e) => setTotal(e.target.value)} /></label>
          </div>
          <p id="key-limits-help" className={css.note}>Limits stop a leaked or runaway key spending more than you chose. Daily resets at midnight UTC. Maximum {CAP_MAX.daily} a day and {CAP_MAX.total} in total.</p>
          <button className="pe-btn pe-btn--gold pe-btn--sm" onClick={() => { setCopied(false); ctl.create(scopes, { capDaily: num(daily), capTotal: num(total) }); }}>Create key</button>
        </section>
        <Card><section aria-label="Connect an agent" className={css.stackTight}>
          <h2>Connect an agent</h2>
          <p className={css.meta}>The MCP endpoint is not live yet, so there is nothing to connect today. When it opens, an agent will use a key from this page like this. The address below is the planned one.</p>
          <pre>{`{
  "mcpServers": {
    "titanos": {
      "url": "https://api.titanos.tech/mcp",
      "headers": { "Authorization": "Bearer YOUR_KEY" }
    }
  }
}`}</pre>
          <p className={css.note}>Agent card at <code>/.well-known/agent.json</code>. More on the <a href="/agents">agent door</a>.</p>
        </section></Card>
      </>)}
    </main>
  );
}

function Meter({ label, used, cap }: { label: string; used: number; cap: number }) {
  const pct = cap > 0 ? Math.min(100, Math.round((used / cap) * 100)) : 0;
  return (
    <div className={css.meter}>
      <div className={css.meterRow}><span>{label}</span><span>{used} of {cap} credits</span></div>
      <div className={css.track} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={cap} aria-valuenow={Math.min(used, cap)}>
        <div className={`${css.fill} ${pct >= 90 ? css.fillHot : ""}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function CapForm({ k, name, onSave, onRevoke }: { k: { capDaily: number; capTotal: number }; name: string; onSave: (c: { capDaily?: number; capTotal?: number }) => void; onRevoke: () => void }) {
  const [d, setD] = useState(String(k.capDaily)); const [t, setT] = useState(String(k.capTotal));
  const [confirming, setConfirming] = useState(false);
  const id = useId();
  return (
    <>
      <div className={css.caps}>
        <label htmlFor={`${id}-d`}>Daily limit (credits)<input id={`${id}-d`} inputMode="numeric" value={d} onChange={(e) => setD(e.target.value)} /></label>
        <label htmlFor={`${id}-t`}>Total limit (credits)<input id={`${id}-t`} inputMode="numeric" value={t} onChange={(e) => setT(e.target.value)} /></label>
      </div>
      {!confirming && (
        <div className={css.actions}>
          <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => onSave({ capDaily: num(d), capTotal: num(t) })}>Save limits</button>
          <button className="pe-btn pe-btn--dark pe-btn--sm pe-btn--danger" onClick={() => setConfirming(true)}>Revoke</button>
        </div>
      )}
      {confirming && (
        <div className={css.confirm} role="alertdialog" aria-label={`Confirm revoking ${name}`}>
          <p>Revoke key <code>{name}</code>? Software using it stops working straight away. This cannot be undone.</p>
          <div className={css.actions}>
            <button className="pe-btn pe-btn--dark pe-btn--sm pe-btn--danger" onClick={() => { setConfirming(false); onRevoke(); }}>Yes, revoke {name}</button>
            <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => setConfirming(false)}>Keep this key</button>
          </div>
        </div>
      )}
    </>
  );
}
