"use client";

import "@/app/app/portal.css";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { browserApi } from "@/lib/portal";
import { loadProBoard } from "@/lib/proboard";
import { EMPTY_BOARD_BODY, EMPTY_BOARD_TEXT, EXAMPLE_FEE_LABEL, NOT_PRO_BODY, NOT_PRO_TEXT, type PageState } from "./model";
import s from "./proboard.module.css";

// Read only. No claim button, no payment call: claiming lives on /pro.
export default function ProBoardClient() {
  const [st, setSt] = useState<PageState>({ kind: "loading" });
  const load = useCallback(async () => {
    setSt({ kind: "loading" });
    try { setSt(await loadProBoard(browserApi())); } catch { setSt({ kind: "error", code: "network" }); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  return (
    <main className="pp-main">
      <p className={s.eyebrow}>Pro seat</p>
      <h1>Pro job board</h1>
      <p>Open jobs that verified owners raised by hand, with your rank and payouts. This page is read only.</p>

      {st.kind === "loading" && <div className={s.skel} role="status"><span className={s.sr}>Loading</span></div>}

      {st.kind === "signed_out" && (
        <section className={s.card}><h2>Sign in to see the board</h2><p>The board is for signed-in pro accounts.</p>
          <Link className="pe-btn pe-btn--gold pe-btn--sm" href="/app/login">Sign in</Link></section>
      )}

      {st.kind === "not_pro" && (
        <section className={s.card} data-testid="not-pro"><h2>{NOT_PRO_TEXT}</h2><p>{NOT_PRO_BODY}</p>
          <Link className="pe-btn pe-btn--gold pe-btn--sm" href="/pro">About the pro seat</Link></section>
      )}

      {st.kind === "error" && (
        <section className={`${s.card} ${s.err}`} role="alert"><h2>We could not load this</h2>
          <p>{st.code === "network" ? "You look offline. Check the connection and try again." : "The board did not load. Try again in a minute."}</p>
          <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => void load()}>Try again</button></section>
      )}

      {st.kind === "ready" && (
        <>
          <div className={s.tiles}>
            <section className={s.card} aria-label="Your rank" data-testid="rank">
              <p className={s.label}>Your rank</p>
              {st.rank ? <>
                <p className={s.big}>{st.rank.tier}</p>
                <p className={s.sub}>{st.rank.points} points, {st.rank.provenFixes} proven fixes, {st.rank.holding} holding, {st.rank.regressed} returned. Hold rate {st.rank.holdRate}.</p>
                <p className={s.cap}>{st.rank.note}</p></> : <p className={s.sub}>Not recorded yet. The rank did not load.</p>}
            </section>
            <section className={s.card} aria-label="Your payouts" data-testid="payouts">
              <p className={s.label}>Your payouts</p>
              {st.payouts ? <>
                <p className={s.big}>{st.payouts.paid}</p>
                <p className={s.sub}>Paid. Waiting for proof {st.payouts.waitingForProof}. Held for review {st.payouts.pendingReview}. Frozen by dispute {st.payouts.frozen}.</p>
                <p className={s.cap}>{st.payouts.rule}</p>
                {st.payouts.recent.length > 0 && (
                  <details><summary>Paid jobs ({st.payouts.recent.length})</summary>
                    <ul className={s.list}>{st.payouts.recent.map((r) => <li key={r.jobId}>{r.domain} {r.amount}</li>)}</ul></details>)}
              </> : <p className={s.sub}>Not recorded yet. Payouts did not load.</p>}
            </section>
          </div>

          <h2>Open jobs</h2>
          <p className={s.cap}>{st.board.activeClaims} in progress with you. {st.board.onboarded ? "Payout setup is done." : "Payout setup is not finished, so claiming stays off until it is."}</p>
          {st.board.empty ? (
            <section className={`${s.card} ${s.empty}`} data-testid="empty"><h3>{EMPTY_BOARD_TEXT}</h3><p>{EMPTY_BOARD_BODY}</p></section>
          ) : (
            <ul className={s.jobs} aria-label="Open jobs">
              {st.board.jobs.map((j) => (
                <li key={j.id} className={s.card} data-testid="job">
                  <div className={s.row}><h3>{j.check}</h3><span className={s.pill} data-sev={j.severity}>{j.severityLabel}</span></div>
                  <p className={s.sub}>{j.domainMasked}. Posted {j.postedLabel}.</p>
                  <dl className={s.facts}>
                    <div><dt>Job pays</dt><dd>{j.payLabel}</dd></div>
                    <div><dt>Claim fee</dt><dd>{j.feeLabel}</dd></div>
                    <div><dt>Effort</dt><dd>{j.effort}</dd></div>
                  </dl>
                  <p className={s.cap}>{j.proof}</p>
                </li>
              ))}
            </ul>
          )}
          {st.board.jobs.some((j) => j.feeIsExample) && <p className={s.cap}>{EXAMPLE_FEE_LABEL}.</p>}
          {st.partial.length > 0 && <p className={s.cap} role="status">Some figures did not load: {st.partial.join(", ")}.</p>}
          <p className={s.cap}>To claim a job, use the <Link href="/pro">pro page</Link>. This view changes nothing.</p>
        </>
      )}
    </main>
  );
}
