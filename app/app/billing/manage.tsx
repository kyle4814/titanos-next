"use client";

import { useState } from "react";
import { REFUND_POLICY, REFUND_POLICY_FALLBACK, refundPolicyKind } from "@/lib/refund";
import s from "./billing.module.css";

const BTN = "pe-btn pe-btn--dark pe-btn--sm";
const SUPPORT = "kyle@titanos.tech";

// Manage subscription: the Stripe customer portal link from GET /billing. Honest when there is none.
export function ManageSubscription({ portalUrl }: { portalUrl?: string | null }) {
  return (
    <section className={s.card} aria-labelledby="bl-manage" data-testid="manage-card" id="manage">
      <h2 id="bl-manage" className={s.title}>Manage subscription</h2>
      {portalUrl ? (<>
        <p className={s.meta}>Opens Stripe, our payment provider. There you can update your card, see your payment history and cancel. You return here afterwards.</p>
        <div className={s.actions}><a className={BTN} href={portalUrl} data-testid="manage-link">Manage subscription</a></div>
      </>) : (
        <p className={s.meta} data-testid="manage-none">No payment profile is on your account yet, so there is nothing to manage on Stripe. After your first payment the link appears here. You can also cancel any plan below, or email <a className={s.link} href={`mailto:${SUPPORT}`}>{SUPPORT}</a>.</p>
      )}
    </section>
  );
}

// Refund request: states the policy for the product first, then asks for one explicit confirmation before sending.
export function RefundRequest({ purchaseId, productId, productLabel, onRequest }: { purchaseId: string; productId: string; productLabel: string; onRequest: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [ok, setOk] = useState(false);
  const kind = refundPolicyKind(productId);
  return (
    <div data-testid="refund-form" className={s.item}>
      {!open ? (
        <div className={s.actions}><button className={BTN} onClick={() => setOpen(true)}>Request refund</button></div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); if (ok) { onRequest(purchaseId); setOpen(false); setOk(false); } }} aria-label={`Refund request for ${productLabel}`}>
          <p className={s.meta}><strong>Refund policy.</strong> {REFUND_POLICY[kind]} {REFUND_POLICY_FALLBACK}</p>
          <label className={s.meta}><input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} /> I have read the policy and want to request a refund for {productLabel}.</label>
          <div className={s.actions}>
            <button className={BTN} type="submit" disabled={!ok}>Send refund request</button>
            <button className={BTN} type="button" onClick={() => { setOpen(false); setOk(false); }}>Not now</button>
          </div>
        </form>
      )}
    </div>
  );
}

// Static policy block, anchored at /app/billing#refunds so the policy is reachable without a purchase.
export function RefundPolicyCard() {
  return (
    <section className={s.card} aria-labelledby="bl-refunds" id="refunds" data-testid="refund-policy">
      <h2 id="bl-refunds" className={s.title}>Cancellation and refunds</h2>
      <p className={s.meta}><strong>Compliance.</strong> {REFUND_POLICY.compliance}</p>
      <p className={s.meta}><strong>Monitor.</strong> {REFUND_POLICY.monitor}</p>
      <p className={s.meta}><strong>AI and Leads.</strong> {REFUND_POLICY.scoped}</p>
      <p className={s.meta}>Cancelling stops future charges. Plans with a three month minimum end when that term is complete. Full terms are on the <a className={s.link} href="/terms">terms page</a>. Questions: <a className={s.link} href={`mailto:${SUPPORT}`}>{SUPPORT}</a>.</p>
    </section>
  );
}
