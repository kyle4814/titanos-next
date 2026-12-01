"use client";

import "@/app/app/portal.css";

import { useEffect, useState } from "react";
import { browserApi, errorText, signedIn } from "@/lib/portal";
import * as ent from "@/lib/portal-ent";
import PartnerBook from "@/components/PartnerBook";
import { EmptyState, ErrorState, Skeleton } from "@/components/app/ui";
import css from "./partner.module.css";
import { summariseEarnings, NO_EARNINGS_TEXT, kindLabel } from "./earnings";


// Partner seat: your client portals (metadata only until a client allows sharing), the commission ledger and payouts.
// Rates shown are the ledger's own; they are EXAMPLE terms until the partner terms are signed off.
export default function PartnerClient() {
  const [partner, setPartner] = useState<ent.Tenant | null>(null);
  const [list, setList] = useState<any[]>([]);
  const [led, setLed] = useState<any>(null);
  const [f, setF] = useState({ name: "", slug: "", clientAdminEmail: "" });
  const [msg, setMsg] = useState("");
  const [phase, setPhase] = useState<"loading" | "signedout" | "notpartner" | "error" | "ready">("loading");
  const [note, setNote] = useState("");
  const api = () => browserApi();
  const act = async (fn: () => Promise<void>) => { try { setMsg(""); setNote(""); await fn(); } catch (e) { setMsg(errorText(e)); } };
  const load = async (p: ent.Tenant) => { setList((await ent.portals(api(), p.id)).portals); setLed(await ent.ledger(api(), p.id)); };
  const boot = async () => {
    setPhase("loading"); setMsg("");
    try {
      if (!signedIn(api())) { setPhase("signedout"); return; }
      const p = (await ent.myTenants(api())).tenants.find((t) => t.kind === "partner");
      if (!p) { setPhase("notpartner"); return; }
      setPartner(p); await load(p); setPhase("ready");
    } catch (e) { setMsg(errorText(e)); setPhase("error"); }
  };
  useEffect(() => { boot(); }, []);
  if (!partner || phase !== "ready") return (
    <main className="pp-main">
      <h1>Partner</h1>
      {phase === "loading" && <Skeleton count={3} height={110} />}
      {phase === "signedout" && <EmptyState title="Sign in to see your partner seat" body="Your referral code, client portals and commission ledger appear here once you are signed in." action={<a className="pe-btn pe-btn--gold pe-btn--sm" href="/app/login">Log in or create your account</a>} />}
      {phase === "notpartner" && <EmptyState title="This login is not a partner account yet" body="Email us to join the partner programme and your seat will appear here." />}
      {phase === "error" && <ErrorState message={msg || "We could not load your partner seat."} onRetry={boot} />}
    </main>
  );
  const sum = summariseEarnings(led?.entries, led?.availableCents);
  const pill = (c: any) => c.sharing ? <span className={`${css.pill} ${css.pillOk}`}>Sharing estate</span> : <span className={css.pill}>Metadata only</span>;
  return (
    <main className="pp-main">
      <h1>{partner.name}</h1>
      {msg && <p role="alert" className={css.note}>{msg}</p>}
      {note && <p role="status" className={css.note}>{note}</p>}
      <div className={css.stack}>
        <section className={`${css.card} ${css.gold}`} aria-label="Referral earnings">
          <span className={css.eyebrow}>Referral earnings</span>
          <h2>Your referral code</h2>
          {partner.refCode ? <div className={css.code}>{partner.refCode}</div> : <p className={css.note}>Your code appears once the partner terms are accepted.</p>}
          <p className={css.note}>A code only applies before a client's first purchase. Entering a code in the client portal is not available in the app yet. You must say you earn a commission when you recommend us.</p>
          <div className={css.stats}>
            <div className={css.stat}><b>{ent.aud(sum.availableCents)}</b><span>Available to pay out</span></div>
            <div className={css.stat}><b>{ent.aud(sum.earnedCents)}</b><span>Commission earned</span></div>
            <div className={css.stat}><b>{sum.commissions}</b><span>Paid referral invoices</span></div>
            <div className={css.stat}><b>{ent.aud(sum.clawedBackCents)}</b><span>Clawed back</span></div>
          </div>
          {!sum.hasEarnings && <p className={css.note}>{NO_EARNINGS_TEXT}</p>}
          {led && <p className={css.note}>{led.rateNote}.</p>}
          <div className="pp-actions"><button className="pe-btn pe-btn--gold pe-btn--sm" disabled={sum.availableCents <= 0} onClick={() => act(async () => { const r = await ent.requestPayout(api(), partner.id); setNote(r.status === "pending_approval" ? "Payout requested. Larger payouts are approved by Kyle before they are sent." : "Payout sent."); await load(partner); })}>Request payout</button></div>
        </section>

        <section className={css.card} aria-label="Client portals">
          <h2>Client portals</h2>
          {list.length === 0 && <EmptyState title="No client portals yet" body="Create one below. A portal shows metadata only until the client allows sharing." />}
          <ul className={css.list}>{list.map((c) => <li key={c.id} className={css.item}><div>{c.name}<small>{c.slug}</small></div>{pill(c)}</li>)}</ul>
          <div className={css.form}>
            <label className={css.field} htmlFor="pt-name">Client name<input id="pt-name" placeholder="Client name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
            <label className={css.field} htmlFor="pt-slug">Portal address<input id="pt-slug" placeholder="portal-address" value={f.slug} onChange={(e) => setF({ ...f, slug: e.target.value.toLowerCase() })} /></label>
            <label className={css.field} htmlFor="pt-email">Client admin email<input id="pt-email" type="email" inputMode="email" placeholder="name@client.com.au" value={f.clientAdminEmail} onChange={(e) => setF({ ...f, clientAdminEmail: e.target.value })} /></label>
            <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => act(async () => { await ent.createPortal(api(), partner.id, f); setF({ name: "", slug: "", clientAdminEmail: "" }); await load(partner); })}>Create portal</button>
          </div>
        </section>

        <PartnerBook partnerId={partner.id} />

        {led && (
          <section className={css.card} aria-label="Commission ledger">
            <h2>Commission ledger</h2>
            {led.entries.length === 0 && <EmptyState title="No ledger entries yet" body="Commission appears here after your first referred client pays an invoice." />}
            <ul className={css.list}>{led.entries.map((e: any) => <li key={e.id} className={css.item}><div>{kindLabel(e.kind)}<small>{e.source ?? "No client label"}{e.rateBps ? ` · ${e.rateBps / 100}% (${e.rateVersion})` : ""}</small></div><span className={css.amt}>{ent.aud(e.amountCents)}</span></li>)}</ul>
          </section>
        )}
      </div>
    </main>
  );
}
