"use client";

import "@/app/app/portal.css";
import css from "./notifications.module.css";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { browserApi, errorText, signedIn } from "@/lib/portal";
import { getNotifyPrefs, saveNotifyPrefs, type NotifyPrefs } from "@/lib/prefs";
import { CHANNELS, EXPLAINER, KINDS, SAVED_TEXT, channelState, changed, errMsg, stateLabel, toggled } from "./model";

export default function NotificationsClient() {
  const [phase, setPhase] = useState<"loading" | "signedout" | "ready" | "error">("loading");
  const [saved, setSaved] = useState<NotifyPrefs | null>(null);
  const [draft, setDraft] = useState<NotifyPrefs | null>(null);
  const [isDefault, setIsDefault] = useState(true);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setPhase("loading"); setErr("");
    try {
      const r = await getNotifyPrefs(browserApi());
      setSaved(r.prefs); setDraft(r.prefs); setIsDefault(r.isDefault); setPhase("ready");
    } catch (e) { setErr(errMsg(e, errorText)); setPhase("error"); }
  }, []);
  useEffect(() => { if (signedIn(browserApi())) load(); else setPhase("signedout"); }, [load]);

  const dirty = !!saved && !!draft && changed(saved, draft);
  const save = async () => {
    if (busy || !draft || !dirty) return;
    setBusy(true); setMsg(""); setErr("");
    try {
      const r = await saveNotifyPrefs(browserApi(), draft);
      setSaved(r.prefs); setDraft(r.prefs); setIsDefault(r.isDefault); setMsg(SAVED_TEXT);
    } catch (e) { setErr(errMsg(e, errorText)); }
    setBusy(false);
  };

  return (
    <main className="pp-main pp-main--narrow">
      <Link href="/app/account" className={css.back}>Back to Account</Link>
      <h1>Notifications</h1>
      <p>Choose which notices you want by email and which you want to see in the app.</p>
      <p className={css.note} data-testid="explainer">{EXPLAINER}</p>
      {phase === "loading" && <p role="status">Loading.</p>}
      {phase === "signedout" && <p>Sign in from any <a href="/app/login">login page</a> to change your notifications.</p>}
      {phase === "error" && (
        <div className={css.err} role="alert">
          <h2>We could not load this</h2>
          <p>{err}</p>
          <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={load}>Try again</button>
        </div>
      )}
      {phase === "ready" && draft && (
        <form className={css.wrap} onSubmit={(e) => { e.preventDefault(); save(); }}>
          {isDefault && <p className={css.meta} data-testid="defaults-note">You have not saved any choices yet. These are the starting choices.</p>}
          {KINDS.map((k) => (
            <fieldset key={k.key} className={css.card} data-kind={k.key}>
              <legend className={css.legend}>{k.title}</legend>
              <p className={css.meta}>{k.blurb}</p>
              {CHANNELS.map((c) => {
                const st = channelState(k.key, c.key);
                const id = `np-${k.key}-${c.key}`;
                return (
                  <div key={c.key} className={css.row}>
                    <label htmlFor={id} className={css.check}>
                      <input id={id} type="checkbox" checked={draft[k.key][c.key]} aria-describedby={`${id}-s`} onChange={() => { setMsg(""); setDraft((p) => (p ? toggled(p, k.key, c.key) : p)); }} />
                      <span>{c.label}</span>
                    </label>
                    <span id={`${id}-s`} className={`${css.state} ${st === "sent" ? css.sent : css.notSent}`} data-state={st}>{stateLabel(st)}</span>
                  </div>
                );
              })}
            </fieldset>
          ))}
          <div className={css.actions}>
            <button type="submit" className="pe-btn pe-btn--gold pe-btn--sm" disabled={busy || !dirty}>{busy ? "Saving..." : "Save choices"}</button>
            {!dirty && !msg && <span className={css.meta}>No changes to save.</span>}
          </div>
          {msg && <p role="status" className={css.status}>{msg}</p>}
          {err && <p role="alert" className={css.errText}>{err}</p>}
        </form>
      )}
    </main>
  );
}
