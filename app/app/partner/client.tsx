"use client";

import "@/app/app/portal.css";

import { useEffect, useState } from "react";
import { browserApi, errorText, signedIn } from "@/lib/portal";
import * as ent from "@/lib/portal-ent";
import PartnerBook from "@/components/PartnerBook";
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
  const api = () => browserApi();
  const act = async (fn: () => Promise<void>) => { try { setMsg(""); await fn(); } catch (e) { setMsg(errorText(e)); } };
  const load = async (p: ent.Tenant) => { setList((await ent.portals(api(), p.id)).portals); setLed(await ent.ledger(api(), p.id)); };
  useEffect(() => {
    act(async () => {
      if (!signedIn(api())) { setMsg("Sign in first."); return; }
      const p = (await ent.myTenants(api())).tenants.find((t) => t.kind === "partner");
      if (!p) { setMsg("This login is not a partner account yet. Email us to join the partner programme."); return; }
      setPartner(p); await load(p);
    });
  }, []);
  if (!partner) return <main className="pp-main"><h1>Partner</h1>{msg && <p role="status">{msg}</p>}</main>;
  const sum = summariseEarnings(led?.entries, led?.availableCents);
  const pill = (c: any) => c.sharing ? <span className={`${css.pill} ${css.pillOk}`}>Sharing estate</span> : <span className={css.pill}>Metadata only</span>;
  return (
    <main className="pp-main">
      <h1>{partner.name}</h1>
      {msg && <p role="status">{msg}</p>}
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
          <div className="pp-actions"><button className="pe-btn pe-btn--dark pe-btn--sm" disabled={sum.availableCents <= 0} onClick={() => act(async () => { const r = await ent.requestPayout(api(), partner.id); setMsg(r.status === "pending_approval" ? "Payout requested. Larger payouts are approved by Kyle before they are sent." : "Payout sent."); await load(partner); })}>Request payout</button></div>
        </section>

        <section className={css.card} aria-label="Client portals">
          <h2>Client portals</h2>
          {list.length === 0 && <p className={css.note}>No client portals yet.</p>}
          <ul className={css.list}>{list.map((c) => <li key={c.id} className={css.item}><div>{c.name}<small>{c.slug}</small></div>{pill(c)}</li>)}</ul>
          <div className={css.form}>
            <input aria-label="Client name" placeholder="Client name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            <input aria-label="Portal address" placeholder="portal-address" value={f.slug} onChange={(e) => setF({ ...f, slug: e.target.value.toLowerCase() })} />
            <input aria-label="Client admin email" placeholder="client admin email" value={f.clientAdminEmail} onChange={(e) => setF({ ...f, clientAdminEmail: e.target.value })} />
            <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => act(async () => { await ent.createPortal(api(), partner.id, f); setF({ name: "", slug: "", clientAdminEmail: "" }); await load(partner); })}>Create portal</button>
          </div>
        </section>

        <PartnerBook partnerId={partner.id} />

        {led && (
          <section className={css.card} aria-label="Commission ledger">
            <h2>Commission ledger</h2>
            {led.entries.length === 0 && <p className={css.note}>No ledger entries yet.</p>}
            <ul className={css.list}>{led.entries.map((e: any) => <li key={e.id} className={css.item}><div>{kindLabel(e.kind)}<small>{e.source ?? "No client label"}{e.rateBps ? ` · ${e.rateBps / 100}% (${e.rateVersion})` : ""}</small></div><span className={css.amt}>{ent.aud(e.amountCents)}</span></li>)}</ul>
          </section>
        )}
      </div>
    </main>
  );
}
