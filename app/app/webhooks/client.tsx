"use client";

import "@/app/app/portal.css";
import css from "./webhooks.module.css";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { browserApi, call, signedIn } from "@/lib/portal";
import { SITE } from "@/lib/config";
import { WebhooksController, type EndpointView } from "@/lib/webhooksPage";

const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString("en-AU") : "never");

export default function WebhooksClient() {
  const ctl = useMemo(() => new WebhooksController((m, p, b) => call(browserApi(), m, p, b as any), SITE.KYLE_EMAIL, () => signedIn(browserApi())), []);
  const s = useSyncExternalStore(ctl.subscribe, ctl.getState, ctl.getState);
  const [url, setUrl] = useState(""); const [note, setNote] = useState("");
  const [all, setAll] = useState(true); const [picked, setPicked] = useState<string[]>([]);
  const [copied, setCopied] = useState(false); const [open, setOpen] = useState<string | null>(null);
  useEffect(() => { ctl.load(); return () => ctl.dismissFresh(); }, [ctl]); // leaving the page forgets the secret
  const toggle = (t: string) => setPicked((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]));
  const copy = async () => { if (s.fresh) { try { await navigator.clipboard.writeText(s.fresh.secret); setCopied(true); } catch { setCopied(false); } } };
  const submit = async () => { setCopied(false); await ctl.create({ url, description: note, eventTypes: all ? ["*"] : picked }); };

  return (
    <main className="pp-main pp-main--narrow">
      <h1>Webhooks</h1>
      <p>A webhook sends a signed message to your own server or tool each time something happens on your account, so you can connect TITANOS to anything that can receive an HTTPS request. Every message is signed with a secret only you hold, and every delivery is logged so you can see it and send it again.</p>
      {s.message && <p role="status">{s.message}</p>}
      {s.status === "loading" && <p role="status">Loading your webhooks.</p>}
      {s.status === "signedout" && <p>Sign in from any <a href="/order/monitor">order page</a> to manage your webhooks.</p>}
      {s.status === "closed" && <p data-state="closed">Webhooks are not open yet. Nothing has been created and nothing will be sent.</p>}
      {s.status === "ready" && (<>
        {s.fresh && (
          <section aria-label="New signing secret" className={`${css.card} ${css.live}`}>
            <h2>{s.fresh.kind === "created" ? "Your signing secret" : "Your new signing secret"}</h2>
            <p>Copy it now. We cannot show it again. Your server uses it to check that a message really came from TITANOS.{s.fresh.kind === "rotated" ? " The old secret keeps working for 24 hours so you can switch over without a gap." : ""}</p>
            <input readOnly aria-label="Signing secret" className={css.secret} value={s.fresh.secret} onFocus={(e) => e.currentTarget.select()} />
            <div className={css.actions}>
              <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={copy}>{copied ? "Copied" : "Copy secret"}</button>
              <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => { setCopied(false); ctl.dismissFresh(); }}>I have saved it</button>
            </div>
          </section>
        )}
        <section className={css.stack} aria-label="Your endpoints">
          <h2>Your endpoints</h2>
          {s.endpoints.length === 0 && <p className={css.meta}>No endpoints yet. Add one below.</p>}
          {s.endpoints.map((e) => <Endpoint key={e.id} e={e} ctl={ctl} busy={s.busy} open={open === e.id} onOpen={() => { const next = open === e.id ? null : e.id; setOpen(next); if (next) ctl.loadDeliveries(e.id); }} d={s.deliveries[e.id]} />)}
        </section>
        <section className={css.stack} aria-label="Add an endpoint">
          <h2>Add an endpoint</h2>
          <div className={css.card}>
            <label className={css.field}>Address (https only)<input type="url" inputMode="url" placeholder="https://example.com/titanos" value={url} onChange={(e) => setUrl(e.target.value)} /></label>
            <label className={css.field}>Note (optional)<input type="text" maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} /></label>
            <fieldset className={css.card}>
              <legend>Events</legend>
              <label className={css.perm}><input type="radio" checked={all} onChange={() => setAll(true)} /> Every event</label>
              <label className={css.perm}><input type="radio" checked={!all} onChange={() => setAll(false)} /> Only the events I choose</label>
              {!all && (
                <div className={css.events}>
                  {s.events.filter((x) => x.type !== "webhook.test").map((x) => (
                    <label key={x.type} className={css.perm}><input type="checkbox" checked={picked.includes(x.type)} onChange={() => toggle(x.type)} /> <span><code>{x.type}</code> <span className={css.planned}>{x.emitted ? "sent today" : "planned, not sent yet"}</span></span></label>
                  ))}
                </div>
              )}
            </fieldset>
            <button className="pe-btn pe-btn--dark pe-btn--sm" disabled={s.busy || !url.trim() || (!all && picked.length === 0)} onClick={submit}>Add endpoint</button>
          </div>
          <p className={css.note}>Some events are planned and are not sent yet. Each one is marked in the list above. Messages go only to public https addresses on port 443 or 8443, and never follow a redirect. Your plan includes one endpoint, and an active monitor plan allows up to 20.</p>
        </section>
        <section className={css.card} aria-label="Check a message">
          <h2>Check a message on your server</h2>
          <p className={css.meta}>Each message carries <code>webhook-id</code>, <code>webhook-timestamp</code> and <code>webhook-signature</code> headers, using the open Standard Webhooks method. The signature is an HMAC-SHA256 of <code>id.timestamp.body</code> with your secret. Ignore a message whose timestamp is more than 5 minutes off, and use <code>webhook-id</code> to ignore repeats.</p>
        </section>
      </>)}
    </main>
  );
}

function Endpoint({ e, ctl, busy, open, onOpen, d }: { e: EndpointView; ctl: WebhooksController; busy: boolean; open: boolean; onOpen: () => void; d?: { rows: import("@/lib/webhooksPage").DeliveryView[]; next: string | null } }) {
  const on = e.status === "active";
  return (
    <div data-endpoint-id={e.id} data-status={e.status} className={`${css.card} ${on ? "" : css.revoked}`}>
      <div className={css.head}>
        <code className={css.url}>{e.url}</code>
        <span className={`${css.pill} ${on ? css.pillOn : css.pillOff}`}>{e.status}</span>
      </div>
      {e.description && <p className={css.meta}>{e.description}</p>}
      <p className={css.meta}>Events: {e.eventTypes.join(", ")}. Last delivered: {when(e.lastSuccessAt)}.{e.failingSince ? ` Failing since ${when(e.failingSince)}.` : ""}{e.disabledReason ? ` Switched off: ${e.disabledReason === "gone_410" ? "your server answered 410 Gone" : "five days of failed deliveries"}.` : ""}{e.previousSecretUntil ? ` The old secret still works until ${when(e.previousSecretUntil)}.` : ""}</p>
      <div className={css.actions}>
        <button className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={() => ctl.test(e.id)}>Send test</button>
        <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={onOpen}>{open ? "Hide deliveries" : "Deliveries"}</button>
        {e.status === "active" && <button className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={() => ctl.setStatus(e.id, "paused")}>Pause</button>}
        {e.status === "paused" && <button className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={() => ctl.setStatus(e.id, "active")}>Resume</button>}
        {e.status === "disabled" && <button className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={() => ctl.setStatus(e.id, "active", true)}>Turn on and send missed events</button>}
        <button className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={() => { if (window.confirm("Make a new secret? The old one keeps working for 24 hours.")) ctl.rotate(e.id); }}>New secret</button>
        <button className="pe-btn pe-btn--dark pe-btn--sm pe-btn--danger" disabled={busy} onClick={() => { if (window.confirm("Delete this endpoint and its delivery log?")) ctl.remove(e.id); }}>Delete</button>
      </div>
      {open && (
        <div className={css.rows} aria-label="Deliveries">
          {!d && <p className={css.meta}>Loading.</p>}
          {d && d.rows.length === 0 && <p className={css.meta}>Nothing has been sent to this endpoint yet.</p>}
          {d?.rows.map((r) => (
            <div key={r.id} className={css.row} data-delivery-id={r.id}>
              <span><code>{r.eventType}</code> {r.replayOf ? "(sent again)" : ""}</span>
              <span>{r.state}{r.lastStatus ? `, answered ${r.lastStatus}` : r.lastError ? `, ${r.lastError}` : ""}, try {r.attempt}</span>
              <span>{when(r.createdAt)}</span>
              {r.eventType !== "webhook.test" && e.status === "active" && <button className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={() => ctl.replay(e.id, r.id)}>Send again</button>}
            </div>
          ))}
          {d?.next && <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => ctl.loadDeliveries(e.id, true)}>Show more</button>}
        </div>
      )}
    </div>
  );
}
