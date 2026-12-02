"use client";

import "@/app/app/portal.css";
import css from "./hire.module.css";

import { useCallback, useEffect, useMemo, useState } from "react";
import { browserApi, errorText, signedIn } from "@/lib/portal";
import { listFindings, listHireRequests, listOwnerDomains, requestHire, type DomainRow, type HireRequest, type OwnerFindingRow } from "@/lib/owner";
import { NOTE_MAX, WHOLE_DOMAIN, errMsg, findingKey, hireable, indicativePrice, noteProblem, normaliseNote, submittedText } from "./logic";

const BTN = "pe-btn pe-btn--dark pe-btn--sm";
const dateAu = (ms: number) => new Date(ms).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
const OTHER = "__other__";

export default function HireClient() {
  const [phase, setPhase] = useState<"loading" | "signedout" | "ready">("loading");
  const [domains, setDomains] = useState<DomainRow[]>([]);
  const [findings, setFindings] = useState<OwnerFindingRow[]>([]);
  const [requests, setRequests] = useState<HireRequest[]>([]);
  const [pick, setPick] = useState<string>(OTHER);
  const [domainId, setDomainId] = useState("");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<{ duplicate: boolean; alerted: boolean; text: string } | null>(null);

  const load = useCallback(async () => {
    const api = browserApi();
    try {
      const [d, f, r] = await Promise.all([listOwnerDomains(api), listFindings(api), listHireRequests(api).catch((e) => { setMsg(errMsg(e, errorText)); return { requests: [] as HireRequest[] }; })]);
      setDomains(d.domains); setFindings(hireable(f.findings)); setRequests(r.requests);
      setDomainId((cur) => cur || d.domains[0]?.id || "");
      setPhase("ready");
    } catch (e) { setMsg(errMsg(e, errorText)); setPhase("ready"); }
  }, []);
  useEffect(() => { if (signedIn(browserApi())) load(); else setPhase("signedout"); }, [load]);

  const chosen = useMemo(() => findings.find((f) => findingKey(f) === pick) ?? null, [findings, pick]);
  const check = chosen ? chosen.check : null;
  const targetDomainId = chosen ? chosen.domainId : domainId;
  const price = indicativePrice(check);
  const problem = noteProblem(note);
  const needsNote = !chosen && normaliseNote(note).length === 0;

  const submit = async () => {
    if (busy || !targetDomainId || problem || needsNote) return;
    setBusy(true); setMsg(""); setSent(null);
    try {
      const n = normaliseNote(note);
      const r = await requestHire(browserApi(), targetDomainId, { ...(check ? { check } : {}), ...(n ? { note: n } : {}) });
      setSent({ duplicate: r.duplicate, alerted: r.request.alerted, text: submittedText(r) });
      setNote("");
      try { setRequests((await listHireRequests(browserApi())).requests); } catch { /* list refresh is best effort */ }
    } catch (e) { setMsg(errMsg(e, errorText)); }
    setBusy(false);
  };

  return (
    <main className="pp-main pp-main--narrow">
      <header className={css.head1}>
        <p className={css.eyebrowTop}>Your plan</p>
        <h1>Have TITANOS do it</h1>
      </header>
      <p>Pick a finding you want us to fix, or describe a job. This is an ask only. No price is agreed, nothing is charged and nothing on your domain changes until you say yes to a quote.</p>
      {msg && <div role="alert" className={`${css.card} ${css.err}`} data-testid="hire-error"><h2 className={css.h3}>We could not load this</h2><p className={css.meta}>{msg}</p></div>}
      {phase === "loading" && <div className={`${css.card} ${css.skel}`} role="status" data-testid="hire-loading"><span className={css.srOnly}>Loading</span><span className={css.bar} aria-hidden="true" /><span className={css.bar} aria-hidden="true" /></div>}
      {phase === "signedout" && <div className={`${css.card} ${css.empty}`} data-testid="hire-signedout"><h2 className={css.h3}>Sign in to ask for help</h2><p className={css.meta}>Requests are saved on your account.</p><div className={css.actions}><a className="pe-btn pe-btn--gold pe-btn--sm" href="/app/login">Log in</a></div></div>}
      {phase === "ready" && domains.length === 0 && !msg && <div className={`${css.card} ${css.empty}`} data-testid="no-domains"><h2 className={css.h3}>No verified domain yet</h2><p className={css.meta}>Add and verify a domain first. Requests are always about a domain you have proven you own.</p><div className={css.actions}><a className="pe-btn pe-btn--gold pe-btn--sm" href="/app/estate">Go to your domains</a></div></div>}
      {phase === "ready" && domains.length > 0 && (
        <div className={css.wrap}>
          <section className={css.card} aria-labelledby="hr-form">
            <span className={css.eyebrow}>New request</span>
            <h2 id="hr-form" style={{ margin: 0 }}>What should we do?</h2>
            <div className={css.field}>
              <label htmlFor="hr-pick">Job</label>
              <select id="hr-pick" value={pick} onChange={(e) => { setPick(e.target.value); setSent(null); }}>
                {findings.length > 0 && <optgroup label="Your open findings">
                  {findings.map((f) => <option key={findingKey(f)} value={findingKey(f)}>{f.check} on {f.domain}</option>)}
                </optgroup>}
                <option value={OTHER}>Something else (I will describe it)</option>
              </select>
              {findings.length === 0 && <p className={css.meta}>No open findings to pick from. If you have not scanned yet, run a scan from your dashboard, or describe the job below.</p>}
            </div>
            {chosen ? (
              <p className={css.meta} data-testid="finding-detail">{chosen.detail}</p>
            ) : (
              <div className={css.field}>
                <label htmlFor="hr-domain">Which domain</label>
                <select id="hr-domain" value={domainId} onChange={(e) => setDomainId(e.target.value)}>
                  {domains.map((d) => <option key={d.id} value={d.id}>{d.domain}</option>)}
                </select>
              </div>
            )}
            <div className={css.field}>
              <label htmlFor="hr-note">{chosen ? "Anything we should know (optional)" : "Describe the job"}</label>
              <textarea id="hr-note" value={note} maxLength={NOTE_MAX + 200} onChange={(e) => setNote(e.target.value)} aria-describedby="hr-count" />
              <span id="hr-count" className={`${css.meta} ${css.count}`}>{normaliseNote(note).length} of {NOTE_MAX}</span>
              {problem && <span role="alert" className={css.meta}>{problem}</span>}
            </div>
            <div data-testid="price-box">
              <p className={css.price}>{price.kind === "catalogue" ? price.line : "Price: we will quote"}</p>
              <p className={css.meta}>{price.kind === "catalogue" ? `From ${price.name}. The final price is confirmed in writing before any work.` : price.text}</p>
            </div>
            <div className={css.actions}>
              <button className={BTN} onClick={submit} disabled={busy || !!problem || needsNote || !targetDomainId}>{busy ? "Sending" : "Send my request"}</button>
            </div>
          </section>

          {sent && (
            <section className={`${css.card} ${css.next}`} role="status" data-testid="sent">
              <span className={css.eyebrow}>{sent.duplicate ? "Already open" : "Request received"}</span>
              <p style={{ margin: 0, color: "#fff" }}>{sent.text}</p>
              <p className={css.meta}>{sent.alerted ? "We have been notified." : "It is saved on your account. Our alert did not go out, so we will see it on our next check rather than straight away."}</p>
            </section>
          )}

          <section className={css.card} aria-labelledby="hr-next">
            <span className={css.eyebrow}>What happens next</span>
            <h2 id="hr-next" style={{ margin: 0 }}>Plainly</h2>
            <ol className={css.steps}>
              <li>We look at your request and the scan results for that domain.</li>
              <li>We reply by email, to the address on your account, with what we would do and a fixed price. The price in the box above is a guide only where one is shown.</li>
              <li>Nothing is charged and nothing on your domain is touched unless you reply yes.</li>
              <li>If you say no, or never reply, that is the end of it.</li>
            </ol>
            <p className={css.meta}>We do not promise a reply time. Questions: email us from your account address.</p>
          </section>

          <section className={css.card} aria-labelledby="hr-list">
            <h2 id="hr-list" style={{ margin: 0 }}>Your requests</h2>
            {requests.length === 0 && <div className={css.empty} data-testid="no-requests"><h3 className={css.h3}>No requests yet</h3><p className={css.meta}>A request you send appears here with its status.</p></div>}
            {requests.map((r) => (
              <div key={r.id} className={css.item} data-request-id={r.id}>
                <div className={css.itemHead}>
                  <span className={css.itemName}>{r.check ? `${r.check} on ${r.domain}` : r.domain}</span>
                  <span className={`${css.pill} ${r.status === "open" ? css.pillOpen : css.pillDone}`}>{r.status === "open" ? "Open" : "Closed"}</span>
                </div>
                <p className={css.meta}>Sent {dateAu(r.createdAt)}</p>
                {r.note && <p className={css.meta}>{r.note}</p>}
              </div>
            ))}
          </section>
        </div>
      )}
    </main>
  );
}
