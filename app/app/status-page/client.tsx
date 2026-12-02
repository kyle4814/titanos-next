"use client";

import "@/app/app/portal.css";
import css from "./statuspage.module.css";

import { useCallback, useEffect, useState } from "react";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { STATUS_ERRORS, listStatusPages, setStatusPage, shareUrl, type StatusPageRow } from "@/lib/statuspage";

const BTN = "pe-btn pe-btn--dark pe-btn--sm";
const BTN_PRIMARY = "pe-btn pe-btn--gold pe-btn--sm";
const msgOf = (e: unknown) => (e instanceof ApiError && STATUS_ERRORS[e.code]) || errorText(e);

// Owner settings for the public status page. Off for every domain until the owner turns it on, one domain at a time.
export default function StatusPageClient() {
  const [phase, setPhase] = useState<"loading" | "signedout" | "ready">("loading");
  const [pages, setPages] = useState<StatusPageRow[]>([]);
  const [msg, setMsg] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const load = useCallback(async () => {
    try { setPages((await listStatusPages(browserApi())).pages); } catch (e) { setMsg(msgOf(e)); }
    setPhase("ready");
  }, []);
  useEffect(() => { if (signedIn(browserApi())) load(); else setPhase("signedout"); }, [load]);

  const toggle = async (p: StatusPageRow) => {
    if (busyId) return;
    setBusyId(p.domainId); setMsg(""); setCopied(null);
    try {
      const next = await setStatusPage(browserApi(), p.domainId, !p.enabled);
      setPages((cur) => cur.map((x) => (x.domainId === next.domainId ? next : x)));
      setMsg(next.enabled ? `The public page for ${next.domain} is on.` : `The public page for ${next.domain} is off. The old link now shows "not available".`);
    } catch (e) { setMsg(msgOf(e)); }
    setBusyId(null);
  };
  const copy = async (p: StatusPageRow) => {
    const url = shareUrl(window.location.origin, p.path);
    try { await navigator.clipboard.writeText(url); setCopied(p.domainId); } catch { setMsg("Could not copy. Select the link and copy it by hand."); }
  };

  return (
    <main className="pp-main pp-main--narrow">
      <a className={css.back} href="/app/account">Back to Account</a>
      <span className={css.eyebrow}>Share</span>
      <h1>Public status page</h1>
      <p>A page anyone with the link can open, for a domain you have verified. It is off until you turn it on, one domain at a time.</p>

      <section className={css.card} aria-labelledby="sp-shows">
        <h2 id="sp-shows" className={css.h2}>What the page shows</h2>
        <ul className={css.list}>
          <li>Your domain name</li>
          <li>Your Business Level</li>
          <li>The date of the last scan</li>
          <li>The grade from that scan</li>
        </ul>
        <p className={css.meta}>It does not show findings, evidence, your account, your email or anything about how to fix a problem. Search engines are told not to list it. Turn it off and the link stops working. Turn it on again later and you get a new link.</p>
      </section>

      {msg && <p role="status" className={css.status}>{msg}</p>}
      {phase === "loading" && <p role="status">Loading.</p>}
      {phase === "signedout" && <p>Sign in from any <a href="/app/login">login page</a> to manage this.</p>}
      {phase === "ready" && pages.length === 0 && !msg && <p data-testid="no-domains">Add and verify a domain first. A public page is only offered for a domain you have proven you own. <a href="/app/estate">Go to your domains</a>.</p>}

      {phase === "ready" && pages.length > 0 && (
        <div className={css.wrap}>
          {pages.map((p) => {
            const url = shareUrl(typeof window === "undefined" ? "" : window.location.origin, p.path);
            return (
              <section key={p.domainId} className={css.card} data-domain-id={p.domainId} aria-label={p.domain}>
                <div className={css.head}>
                  <h2 className={css.domain}>{p.domain}</h2>
                  <span className={`${css.pill} ${p.enabled ? css.pillOn : css.pillOff}`} data-state={p.enabled ? "on" : "off"}>{p.enabled ? "Public page on" : "Public page off"}</span>
                </div>
                {p.enabled && p.path && (
                  <div className={css.field}>
                    <label htmlFor={`sp-url-${p.domainId}`}>Link to share</label>
                    <input id={`sp-url-${p.domainId}`} readOnly value={url} onFocus={(e) => e.currentTarget.select()} />
                    <div className={css.actions}>
                      <button className={BTN} onClick={() => copy(p)}>{copied === p.domainId ? "Copied" : "Copy link"}</button>
                      <a className={BTN} href={p.path} target="_blank" rel="noreferrer">Open the page</a>
                    </div>
                  </div>
                )}
                {!p.enabled && <p className={css.meta}>Nobody can see anything about this domain from the outside until you turn this on.</p>}
                <div className={css.actions}>
                  <button className={p.enabled ? BTN : BTN_PRIMARY} onClick={() => toggle(p)} disabled={busyId !== null}>
                    {busyId === p.domainId ? "Saving" : p.enabled ? "Turn off" : "Turn on"}
                  </button>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </main>
  );
}
