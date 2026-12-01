"use client";
import s from "@/app/app/billing/billing.module.css";
import { dateAu, money, productName } from "@/app/app/billing/catalogue";
import type { ReturnState } from "./paymentReturn";

const BTN = "pe-btn pe-btn--dark pe-btn--sm";

export default function PaymentReturn({ state, onRefresh, onDismiss }: { state: ReturnState; onRefresh: () => void; onDismiss: () => void }) {
  if (state.kind === "none") return null;
  if (state.kind === "cancelled") return (
    <section role="status" data-testid="payment-cancelled" className={`${s.card} ${s.plan}`}>
      <h2 className={s.title}>Checkout cancelled</h2>
      <p className={s.meta}>You were not charged. Nothing has changed on your account.</p>
      <div className={s.actions}><a className={BTN} href="/pricing">See plans</a><button className={BTN} onClick={onDismiss}>Dismiss</button></div>
    </section>
  );
  if (state.kind === "paid") {
    const p = state.purchase;
    return (
      <section role="status" data-testid="payment-success" className={`${s.card} ${s.plan}`}>
        <span className={s.eyebrow}>Payment received</span>
        <h2 className={s.title}>{productName(p.productId)}, {money(p.amountCents)}</h2>
        <p className={s.meta}>{p.paidAt ? `Paid ${dateAu(p.paidAt)}. ` : ""}Here is what happens next:</p>
        <ul className={s.meta}>
          <li>Your purchase and invoice appear below on this page.</li>
          <li>A receipt is emailed to the address on your account.</li>
          <li>We start on your order and contact you if we need anything from you.</li>
        </ul>
        <div className={s.actions}><button className={BTN} onClick={onDismiss}>Got it</button></div>
      </section>
    );
  }
  return (
    <section role="status" data-testid="payment-processing" className={`${s.card} ${s.plan}`}>
      <span className={s.eyebrow}>{state.waiting ? "Confirming payment" : "Still processing"}</span>
      <h2 className={s.title}>{state.waiting ? "Checking that your payment has landed" : "Your payment is still processing"}</h2>
      <p className={s.meta}>
        {state.waiting
          ? "Stripe confirms payments to us in the background, which usually takes a few seconds."
          : "We have not had confirmation from Stripe yet. This can take a few minutes. Nothing is lost: your purchase will show below once it is confirmed, and you can check again at any time."}
      </p>
      {!state.waiting && <div className={s.actions}><button className={BTN} onClick={onRefresh}>Check again</button></div>}
    </section>
  );
}
