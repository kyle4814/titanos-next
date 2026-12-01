"use client";

import "@/app/app/portal.css";
import css from "./psa.module.css";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { browserApi, call, signedIn } from "@/lib/portal";
import { SITE } from "@/lib/config";
import { KINDS, KIND_IDS, SEVERITIES, PsaController, emptyRow, formFromMapping, type ConnRow, type MappingForm, type PsaKind } from "@/lib/psaPage";

export default function PsaClient() {
  const ctl = useMemo(() => new PsaController((m, p, b) => call(browserApi(), m, p, b as any), SITE.KYLE_EMAIL, () => signedIn(browserApi())), []);
  const s = useSyncExternalStore(ctl.subscribe, ctl.getState, ctl.getState);
  useEffect(() => { ctl.load(); }, [ctl]);
  return (
    <main className="pp-main pp-main--narrow">
      <h1>PSA tickets</h1>
      <p>Connect your PSA and TITANOS opens one ticket for each new finding, adds the proof when the fix is checked, and resolves the ticket. It never opens a second ticket for the same finding and never closes a ticket a person has reopened. You keep your own keys: they are stored sealed and we only use them to create tickets.</p>
      <p className={css.meta}>Built for ConnectWise Manage, Autotask PSA and HaloPSA. None has been tested against a live tenant: the connectors are built and tested against simulated servers, and the request shapes come from each vendor's public API as we understand it, not from a live call. Check your first tickets with the preview before relying on them. Ticket creation also depends on the event feed being connected, which is not done yet. Other tools, and how each would connect, are on <a href="/integrations">the integrations list</a> with their status.</p>
      {s.message && <p role="status">{s.message}</p>}
      {s.status === "loading" && <p role="status">Loading your connections.</p>}
      {s.status === "signedout" && <p>Sign in from any <a href="/order/monitor">order page</a> to connect a PSA.</p>}
      {s.status === "closed" && <p data-state="closed">Ticket push is not open yet. Nothing has been connected and no ticket can be created.</p>}
      {s.status === "ready" && (<>
        <section className={css.stack} aria-label="Your connections">
          <h2>Your connections</h2>
          {s.connections.length === 0 && <p className={css.meta}>No connections yet. Add one below.</p>}
          {s.connections.map((c) => <Connection key={c.id} c={c} ctl={ctl} preview={s.preview?.id === c.id ? s.preview : null} />)}
        </section>
        <AddForm ctl={ctl} />
        {s.tickets.length > 0 && (
          <section className={css.stack} aria-label="Tickets">
            <h2>Recent tickets</h2>
            {s.tickets.slice(0, 20).map((t) => <p key={t.findingId + t.ticketRef} className={css.meta}>{t.domain}: ticket {t.ticketRef ?? "pending"} ({t.state.replace("_", " ")})</p>)}
          </section>
        )}
      </>)}
    </main>
  );
}

function AddForm({ ctl }: { ctl: PsaController }) {
  const [kind, setKind] = useState<PsaKind>("connectwise");
  const [name, setName] = useState(""); const [base, setBase] = useState(""); const [creds, setCreds] = useState<Record<string, string>>({});
  const k = KINDS[kind];
  return (
    <form className={css.card} aria-label="Add a connection" autoComplete="off" onSubmit={async (e) => { e.preventDefault(); const ok = await ctl.create(kind, name, base, creds); if (ok) { setCreds({}); setName(""); setBase(""); } }}>
      <h2>Add a connection</h2>
      <label className={css.field}>PSA
        <select value={kind} onChange={(e) => { setKind(e.target.value as PsaKind); setCreds({}); }}>{KIND_IDS.map((x) => <option key={x} value={x}>{KINDS[x].name}</option>)}</select>
      </label>
      <label className={css.field}>Name (optional)<input value={name} maxLength={80} onChange={(e) => setName(e.target.value)} /></label>
      <label className={css.field}>PSA address<input value={base} placeholder={k.baseHint} required={k.needsBase} inputMode="url" onChange={(e) => setBase(e.target.value)} /></label>
      <div className={css.grid}>
        {k.creds.map((f) => <label key={f.key} className={css.field}>{f.label}<input type={f.secret ? "password" : "text"} autoComplete="off" required value={creds[f.key] ?? ""} onChange={(e) => setCreds({ ...creds, [f.key]: e.target.value })} /></label>)}
      </div>
      <p className={css.meta}>Create an API user in your PSA with the least rights that allow creating and updating service tickets, and nothing else.</p>
      <div className={css.actions}><button className="pe-btn pe-btn--dark pe-btn--sm" type="submit">Save connection</button></div>
    </form>
  );
}

function Connection({ c, ctl, preview }: { c: ConnRow; ctl: PsaController; preview: { wouldDo: string; draft?: any; requests: { method: string; url: string; body?: unknown }[] } | null }) {
  const k = KINDS[c.kind];
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<MappingForm>(() => formFromMapping(c.mapping));
  const [pvType, setPvType] = useState("finding.opened"); const [pvDomain, setPvDomain] = useState("");
  const setRow = (i: number, key: string, v: string) => setForm({ ...form, rows: form.rows.map((r, j) => (j === i ? { ...r, [key]: v } : r)) });
  return (
    <div className={css.card} data-conn-id={c.id}>
      <div className={css.head}><strong>{c.name || k.name}</strong><span className={`${css.pill} ${c.status === "active" ? css.pillOn : css.pillOff}`}>{c.status}</span></div>
      <p className={css.meta}>{k.name} at {c.baseUrl}{c.lastOkAt ? `. Last worked ${new Date(c.lastOkAt).toLocaleString("en-AU")}.` : ". Not tested yet."}{c.lastError ? ` Last problem: ${c.lastError}.` : ""}</p>
      <div className={css.actions}>
        <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => ctl.test(c.id)}>Test connection</button>
        <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => setOpen(!open)}>{open ? "Hide mapping" : "Map domains"}</button>
        <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => { if (window.confirm("Remove this connection? No tickets are deleted in your PSA.")) ctl.remove(c.id); }}>Remove</button>
      </div>
      {open && (
        <div className={css.stack}>
          <h3>Which domain goes where</h3>
          <p className={css.meta}>Use * as the domain to send everything to one place. Ids are the numbers your PSA shows for each company, board or queue.</p>
          {form.rows.map((r, i) => (
            <div key={i} className={css.row}>
              <label className={css.field}>Domain<input value={r.domain} placeholder="client.com.au or *" onChange={(e) => setRow(i, "domain", e.target.value)} /></label>
              <div className={css.grid}>{k.target.map((f) => <label key={f.key} className={css.field}>{f.label}<input inputMode="numeric" value={(r as any)[f.key]} onChange={(e) => setRow(i, f.key, e.target.value)} /></label>)}</div>
            </div>
          ))}
          <div className={css.actions}><button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => setForm({ ...form, rows: [...form.rows, emptyRow()] })}>Add a domain</button></div>
          <h3>Priority ids</h3>
          <div className={css.grid}>{SEVERITIES.map((sv) => <label key={sv} className={css.field}>{sv[0].toUpperCase() + sv.slice(1)}<input inputMode="numeric" value={form.priority[sv]} onChange={(e) => setForm({ ...form, priority: { ...form.priority, [sv]: e.target.value } })} /></label>)}</div>
          <h3>Status ids</h3>
          <p className={css.meta}>{k.statusNote}</p>
          <div className={css.grid}>
            <label className={css.field}>Open or reopened<input inputMode="numeric" value={form.openStatus} onChange={(e) => setForm({ ...form, openStatus: e.target.value })} /></label>
            <label className={css.field}>Resolved<input inputMode="numeric" value={form.resolvedStatus} onChange={(e) => setForm({ ...form, resolvedStatus: e.target.value })} /></label>
          </div>
          <label className={css.check}><input type="checkbox" checked={form.resolveOnFixed} onChange={(e) => setForm({ ...form, resolveOnFixed: e.target.checked })} />Resolve the ticket when the fix is proven</label>
          <label className={css.check}><input type="checkbox" checked={form.reopenOnRegressed} onChange={(e) => setForm({ ...form, reopenOnRegressed: e.target.checked })} />Reopen the ticket if the problem comes back</label>
          <div className={css.actions}><button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => ctl.saveMapping(c.id, form)}>Save mapping</button></div>
          <h3>Preview a ticket</h3>
          <p className={css.meta}>Shows what TITANOS would send for a sample finding. Nothing is sent to your PSA.</p>
          <div className={css.grid}>
            <label className={css.field}>Event<select value={pvType} onChange={(e) => setPvType(e.target.value)}><option value="finding.opened">Finding opened</option><option value="finding.fixed">Finding fixed</option><option value="finding.regressed">Finding came back</option></select></label>
            <label className={css.field}>Domain<input value={pvDomain} placeholder="client.com.au" onChange={(e) => setPvDomain(e.target.value)} /></label>
          </div>
          <div className={css.actions}><button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => ctl.preview(c.id, pvType, pvDomain)}>Preview</button></div>
          {preview && (
            <div className={css.card} aria-label="Preview">
              <p>{preview.wouldDo}</p>
              {preview.draft && <pre className={css.pre}>{preview.draft.title + "\n\n" + preview.draft.body}</pre>}
              {preview.requests.map((r, i) => <pre key={i} className={css.pre}>{r.method + " " + r.url + (r.body ? "\n" + JSON.stringify(r.body, null, 1) : "")}</pre>)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
