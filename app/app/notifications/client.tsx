"use client";

import "@/app/app/portal.css";
import css from "./notifications.module.css";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { browserApi, call, signedIn } from "@/lib/portal";
import { SITE } from "@/lib/config";
import { EVENT_CHOICES, KIND_HELP, KIND_LABEL, NotificationsController, SEVERITY_CHOICES, statusLabel, tokenFromHash, type Channel, type Kind, type Rules } from "@/lib/notificationsPage";

const KINDS: Kind[] = ["slack", "teams", "discord", "telegram", "email"];

export default function NotificationsClient() {
  const ctl = useMemo(() => new NotificationsController(
    (m, p, b) => call(browserApi(), m, p, b as any),
    (m, p, b) => call(browserApi(), m, p, b as any, false),
    SITE.KYLE_EMAIL, () => signedIn(browserApi())), []);
  const s = useSyncExternalStore(ctl.subscribe, ctl.getState, ctl.getState);
  useEffect(() => {
    const t = tokenFromHash(window.location.hash);
    if (t) { window.history.replaceState(null, "", window.location.pathname); if (t.kind === "confirm") void ctl.confirm(t.token); else void ctl.unsubscribe(t.token); }
    void ctl.load();
  }, [ctl]);

  return (
    <main className="pp-main pp-main--narrow">
      <h1>Notifications</h1>
      <p>Send TITANOS security alerts where your team already works. Each channel is yours: you create the webhook or bot in your own Slack, Teams, Discord or Telegram, and TITANOS posts to it. Alerts say what changed, link to the proof, and carry no passwords or customer data.</p>
      <p className={css.meta}>Status: you can add a channel and send a test message. Alerts from real scans are not switched on yet, because the event feed that triggers them is not connected. Nothing is sent to a channel until then except the test and the confirmation email.</p>
      {s.tokenMessage && <p role="status" className={css.banner}>{s.tokenMessage}</p>}
      {s.message && <p role="status">{s.message}</p>}
      {s.status === "loading" && <p role="status">Loading your channels.</p>}
      {s.status === "signedout" && <p>Sign in from any <a href="/order/monitor">order page</a> to manage notifications.</p>}
      {s.status === "closed" && <p data-state="closed">Notifications are not open yet. Nothing has been connected and nothing is sent.</p>}
      {s.status === "ready" && (<>
        <section className={css.stack} aria-label="Your channels">
          <h2>Your channels</h2>
          {s.channels.length === 0 && <p className={css.meta}>No channels yet. Add one below.</p>}
          {s.channels.map((c) => <ChannelCard key={c.id} c={c} ctl={ctl} />)}
        </section>
        <AddForm ctl={ctl} full={s.channels.length >= s.limit} />
        <p className={css.note}>Alerts for the same finding are sent once. Each channel is limited to 30 messages an hour, and anything over that, or inside your quiet hours, arrives together as one digest. A channel that stops working shows here as Not delivering.</p>
      </>)}
    </main>
  );
}

function ChannelCard({ c, ctl }: { c: Channel; ctl: NotificationsController }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={css.card} data-channel-id={c.id} data-status={c.status}>
      <div className={css.head}>
        <span className={css.name}>{c.name} <span className={css.meta}>({KIND_LABEL[c.kind]})</span></span>
        <span className={`${css.pill} ${c.status === "active" ? css.pillOn : c.status === "failing" ? css.pillOff : ""}`}>{statusLabel(c)}</span>
      </div>
      <p className={css.meta}>{c.target}{c.lastOkAt ? ` · last delivered ${new Date(c.lastOkAt).toLocaleString("en-AU")}` : ""}{c.lastError && c.status !== "pending" ? ` · last problem: ${c.lastError}` : ""}</p>
      <div className={css.actions}>
        {c.status !== "pending" && <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => ctl.test(c.id)}>Send test</button>}
        {c.status === "active" && <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => ctl.setStatus(c.id, "paused")}>Pause</button>}
        {(c.status === "paused" || c.status === "failing") && <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => ctl.setStatus(c.id, "active")}>Turn on</button>}
        <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => setOpen(!open)}>{open ? "Close routing" : "Routing"}</button>
        <button className="pe-btn pe-btn--dark pe-btn--sm pe-btn--danger" onClick={() => { if (window.confirm("Remove this channel? Alerts stop straight away.")) ctl.remove(c.id); }}>Remove</button>
      </div>
      {open && <RulesForm c={c} onSave={(r) => ctl.saveRules(c.id, r)} />}
    </div>
  );
}

function RulesForm({ c, onSave }: { c: Channel; onSave: (r: Partial<Rules>) => void }) {
  const [events, setEvents] = useState<string[]>(c.rules.events);
  const [sev, setSev] = useState(c.rules.minSeverity);
  const [mode, setMode] = useState(c.rules.mode);
  const [qOn, setQOn] = useState(!!c.rules.quietHours);
  const [qs, setQs] = useState(c.rules.quietHours?.start ?? "22:00");
  const [qe, setQe] = useState(c.rules.quietHours?.end ?? "07:00");
  const [tz, setTz] = useState(c.rules.tz);
  const toggle = (id: string) => setEvents((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));
  return (
    <fieldset className={css.stack}>
      <legend>Which events</legend>
      {EVENT_CHOICES.map((e) => <label key={e.id} className={css.check}><input type="checkbox" checked={events.includes(e.id)} onChange={() => toggle(e.id)} /> {e.label}</label>)}
      <div className={css.row}>
        <label className={css.field}>Lowest severity for findings
          <select value={sev} onChange={(e) => setSev(e.target.value)}>{SEVERITY_CHOICES.map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
        <label className={css.field}>How often
          <select value={mode} onChange={(e) => setMode(e.target.value as Rules["mode"])}><option value="instant">As they happen</option><option value="hourly">Hourly digest</option><option value="daily">Daily digest at 8am</option></select></label>
      </div>
      <label className={css.check}><input type="checkbox" checked={qOn} onChange={() => setQOn(!qOn)} /> Quiet hours (alerts wait and arrive together afterwards)</label>
      {qOn && <div className={css.row}>
        <label className={css.field}>From <input type="time" value={qs} onChange={(e) => setQs(e.target.value)} /></label>
        <label className={css.field}>Until <input type="time" value={qe} onChange={(e) => setQe(e.target.value)} /></label>
      </div>}
      <label className={css.field}>Time zone <input value={tz} onChange={(e) => setTz(e.target.value)} /></label>
      <div className={css.actions}><button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => onSave({ events, minSeverity: sev, mode, tz, quietHours: qOn ? { start: qs, end: qe } : null })}>Save routing</button></div>
    </fieldset>
  );
}

function AddForm({ ctl, full }: { ctl: NotificationsController; full: boolean }) {
  const [kind, setKind] = useState<Kind>("slack");
  const [name, setName] = useState("");
  const [url, setUrl] = useState(""); const [token, setToken] = useState(""); const [chat, setChat] = useState(""); const [to, setTo] = useState("");
  const help = KIND_HELP[kind];
  const submit = async () => {
    const config = kind === "telegram" ? { token: token.trim(), chatId: chat.trim() } : kind === "email" ? { to: to.trim() } : { url: url.trim() };
    const ok = await ctl.create(kind, name.trim() || `${KIND_LABEL[kind]} alerts`, config);
    if (ok) { setUrl(""); setToken(""); setChat(""); setTo(""); setName(""); }   // the secret leaves the form the moment it is sent
  };
  return (
    <section className={css.card} aria-label="Add a channel">
      <h2>Add a channel</h2>
      <label className={css.field}>Type
        <select value={kind} onChange={(e) => setKind(e.target.value as Kind)}>{KINDS.map((k) => <option key={k} value={k}>{KIND_LABEL[k]}</option>)}</select></label>
      <p className={css.note}>{help.how}</p>
      <label className={css.field}>Name <input value={name} maxLength={60} placeholder={`${KIND_LABEL[kind]} alerts`} onChange={(e) => setName(e.target.value)} /></label>
      {kind === "telegram" ? (<div className={css.row}>
        <label className={css.field}>Bot token <input type="password" autoComplete="off" value={token} onChange={(e) => setToken(e.target.value)} /></label>
        <label className={css.field}>Chat id <input autoComplete="off" value={chat} onChange={(e) => setChat(e.target.value)} /></label>
      </div>) : kind === "email" ? (
        <label className={css.field}>{help.field} <input type="email" autoComplete="off" value={to} onChange={(e) => setTo(e.target.value)} /></label>
      ) : (
        <label className={css.field}>{help.field} <input type="password" autoComplete="off" value={url} onChange={(e) => setUrl(e.target.value)} /></label>
      )}
      <div className={css.actions}><button className="pe-btn pe-btn--dark pe-btn--sm" disabled={full} onClick={submit}>{full ? "Channel limit reached" : "Add channel"}</button></div>
    </section>
  );
}
