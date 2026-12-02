"use client";

import "@/app/app/portal.css";
import s from "./billing.module.css";

import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, CircleAlert, Clock } from "lucide-react";
import { browserApi, call, errorText, signOut, signedIn } from "@/lib/portal";
import { PENDING_RETRY_LABEL, PENDING_STILL_TEXT, submitRefund } from "@/lib/refund";
import { planLabel } from "@/lib/planNames";
import { ManageSubscription, RefundPolicyCard, RefundRequest } from "./manage";
import PaymentReturn from "@/components/app/PaymentReturn";
import { POLL_MS, parseReturn, returnState } from "@/components/app/paymentReturn";
import { PRODUCT_INFO, currentPlan, dateAu, money, priceLine, productName, subState, type Purchase, type Sub } from "./catalogue";

const esc = (x: string) => x.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c] as string));
const BTN = "pe-btn pe-btn--dark pe-btn--sm";

// Quiet danger action with a confirm step that names the plan. Calls the same cancel handler as before.
function CancelControl({ name, onConfirm }: { name: string; onConfirm: () => void }) {
  const [open, setOpen] = useState(false);
  if (!open) return <button type="button" className={s.quietDanger} data-testid="cancel-open" onClick={() => setOpen(true)}>Cancel {name}</button>;
  return (
    <div className={s.confirm} role="group" aria-label={`Confirm cancelling ${name}`} data-testid="cancel-confirm">
      <p className={s.confirmText}>Cancel {name}? Future charges stop. Your plan ends on its end date, and any minimum term still applies.</p>
      <div className={s.actions}>
        <button type="button" className={`${BTN} pe-btn--danger`} data-testid="cancel-yes" onClick={() => { setOpen(false); onConfirm(); }}>Yes, cancel {name}</button>
        <button type="button" className={BTN} onClick={() => setOpen(false)}>Keep my plan</button>
      </div>
    </div>
  );
}

export default function BillingClient() {
  const [data, setData] = useState<any>(null);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState<{ purchaseId: string; refundId: string; text: string; again: boolean } | null>(null);
  const load = useCallback(async () => {
    try { const [b, i] = await Promise.all([call(browserApi(), "GET", "/billing"), call(browserApi(), "GET", "/invoices")]); setData(b); setInvoices(i.invoices); setFailed(false); }
    catch (e) { setMsg(errorText(e)); setFailed(true); }
  }, []);
  const [ret, setRet] = useState<{ done?: string; cancelled: boolean }>({ cancelled: false });
  const [attempts, setAttempts] = useState(0);
  const read = useCallback(async () => { await load(); setAttempts((n) => n + 1); }, [load]);
  useEffect(() => { setRet(parseReturn(window.location.search)); }, []);
  useEffect(() => { if (signedIn(browserApi())) read(); else setMsg("Sign in from any order page to see your billing."); }, [read]);
  const retState = !data && msg ? ({ kind: "none" } as const) : returnState(ret, data ? data.purchases ?? [] : null, attempts);
  // Poll while the webhook lands: a few reads, then say "processing" honestly.
  useEffect(() => {
    if (retState.kind !== "processing" || !retState.waiting || attempts === 0) return;
    const t = setTimeout(() => { read(); }, POLL_MS);
    return () => clearTimeout(t);
  }, [retState.kind, retState.kind === "processing" && retState.waiting, attempts, read]);
  const dismissReturn = () => { setRet({ cancelled: false }); try { window.history.replaceState(null, "", window.location.pathname); } catch { /* ignore */ } };
  const recheck = () => { setAttempts(0); read(); };

  const act = async (fn: () => Promise<string>) => { try { setMsg(await fn()); await load(); } catch (e) { setMsg(errorText(e)); } };
  const cancel = (id: string) => act(async () => { const r = await call(browserApi(), "POST", `/subscriptions/${id}/cancel`); return `Cancellation scheduled. Service ends ${new Date(r.effectiveAt).toLocaleDateString("en-AU")}.`; });
  // A 503 refund_record_pending means Stripe issued the refund and our record is catching up. Retrying replays the same request.
  const refund = async (id: string, again = false) => {
    const o = await submitRefund(() => call(browserApi(), "POST", "/refunds", { purchaseId: id }), id);
    if (o.kind === "pending") { setPending({ purchaseId: o.purchaseId, refundId: o.refundId, text: again ? PENDING_STILL_TEXT : o.text, again }); setMsg(""); return; }
    setPending(null);
    if (o.kind === "error") { setMsg(errorText(o.error)); return; }
    setMsg(o.text); await load();
  };
  const invoice = async (id: string) => { try { const t = await call(browserApi(), "GET", `/invoices/${id}`); const w = window.open("", "_blank"); if (w) { w.document.write(`<pre>${esc(String(t))}</pre>`); w.document.close(); } } catch (e) { setMsg(errorText(e)); } };
  const exportData = async () => { try { const j = await call(browserApi(), "GET", "/account/export"); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(j, null, 2)], { type: "application/json" })); a.download = "titanos-my-data.json"; a.click(); } catch (e) { setMsg(errorText(e)); } };
  const del = () => { if (window.confirm("Delete your account? Subscriptions are cancelled and your details are erased. Invoices are kept without your email, as tax law requires.")) act(async () => { await call(browserApi(), "DELETE", "/account", { confirm: "DELETE" }); await signOut(browserApi()); setData(null); return "Account deleted."; }); };

  const subs: Sub[] = data?.subscriptions ?? [];
  const purchases: Purchase[] = data?.purchases ?? [];
  const plan = data ? currentPlan(subs) : null;
  const planPurchase = plan ? purchases.find((p) => p.id === plan.purchaseId) : undefined;
  const planState = plan ? subState(plan) : null;

  return (
    <main className="pp-main pp-main--narrow">
      <h1>Billing</h1>
      <PaymentReturn state={retState} onRefresh={recheck} onDismiss={dismissReturn} />
      {msg && <p role="status" className={s.status}>{msg}</p>}
      {pending && (
        <div role="status" data-testid="refund-pending" className={`${s.card} ${s.plan}`}>
          <p>{pending.text}</p>
          {pending.refundId && <p>Refund reference: <code>{pending.refundId}</code></p>}
          <button className={BTN} onClick={() => refund(pending.purchaseId, true)}>{PENDING_RETRY_LABEL}</button>
        </div>
      )}
      {!data && !failed && !msg && (
        <div className={s.wrap} role="status" data-testid="billing-loading"><span className={s.srOnly}>Loading</span>
          <div className={s.skel} /><div className={s.skel} /><div className={s.skel} />
        </div>
      )}
      {!data && failed && (
        <div className={s.err} role="alert" data-testid="billing-error">
          <h2 className={s.title}>We could not load your billing</h2>
          <p className={s.meta}>Nothing has changed on your account. Check your connection and try again.</p>
          <div className={s.actions}><button type="button" className={BTN} onClick={recheck}>Try again</button></div>
        </div>
      )}
      {data && (
        <div className={s.wrap}>
          <section className={`${s.card} ${s.plan}`} aria-labelledby="bl-plan" data-testid="plan-card">
            <span className={s.eyebrow}>Your plan</span>
            {plan ? (<>
              <h2 id="bl-plan" className={s.title}>{planLabel(plan.productId)}</h2>
              <p className={s.price}>{priceLine(planPurchase?.amountCents ?? PRODUCT_INFO[plan.productId]?.amountCents ?? 0, plan.productId)}</p>
              <span className={`${s.pill} ${planState === "active" ? s.pillOk : s.pillWarn}`}>{planState === "active" ? <CheckCircle2 size={14} aria-hidden="true" /> : <Clock size={14} aria-hidden="true" />}{planState === "active" ? "Active" : `Ends ${dateAu(plan.cancelAt as number)}`}</span>
              <p className={s.meta}>Started {dateAu(plan.startedAt)}.</p>
              {planState === "active" && <CancelControl name={planLabel(plan.productId)} onConfirm={() => cancel(plan.id)} />}
            </>) : (<>
              <h2 id="bl-plan" className={s.title}>No active plan</h2>
              <p className={s.meta}>You have no subscription running. The free scan costs nothing, and plans are listed on the pricing page.</p>
              <div className={s.actions}>
                <a className={BTN} href="/pricing">See plans</a>
              </div>
            </>)}
          </section>

          <ManageSubscription portalUrl={data.portalUrl} />

          <section className={s.card} aria-labelledby="bl-buy">
            <h2 id="bl-buy" className={s.title}>Purchases</h2>
            {purchases.length === 0 && <p className={s.empty}>No purchases yet.</p>}
            {purchases.map((p) => {
              const sub = subs.find((x) => x.purchaseId === p.id);
              return (
                <div key={p.id} className={s.item}>
                  <div className={s.itemHead}><span className={s.itemName}>{planLabel(p.productId)}</span><span className={s.itemAmt}>{money(p.amountCents)}</span></div>
                  <span className={`${s.pill} ${p.status === "paid" ? s.pillOk : s.pillDim}`}>{p.status}</span>
                  {p.paidAt && <p className={s.meta}>Paid {dateAu(p.paidAt)}{sub?.cancelAt ? `. Ends ${dateAu(sub.cancelAt)}` : ""}</p>}
                  {(sub && !sub.cancelAt && !sub.cancelledAt) && (
                    <CancelControl name={planLabel(p.productId)} onConfirm={() => cancel(sub.id)} />
                  )}
                  {p.status === "paid" && <RefundRequest purchaseId={p.id} productId={p.productId} productLabel={productName(p.productId)} onRequest={(id) => refund(id)} />}
                </div>
              );
            })}
          </section>

          <RefundPolicyCard />

          <section className={s.card} aria-labelledby="bl-inv">
            <h2 id="bl-inv" className={s.title}>Invoices</h2>
            {invoices.length === 0 ? (
              <div className={s.emptyBox} data-testid="invoices-empty"><CircleAlert size={20} aria-hidden="true" /><p className={s.empty}>No invoices yet. Each payment adds one here.</p></div>
            ) : (
              <table className={s.table} data-testid="invoice-table">
                <caption className={s.srOnly}>Invoices</caption>
                <thead><tr><th scope="col">Number</th><th scope="col">Plan</th><th scope="col">Issued</th><th scope="col" className={s.num}>Amount</th><th scope="col"><span className={s.srOnly}>Action</span></th></tr></thead>
                <tbody>
                  {invoices.map((i) => (
                    <tr key={i.id}>
                      <td data-label="Number" className={s.itemName}>{i.number}</td>
                      <td data-label="Plan">{planLabel(i.productId)}</td>
                      <td data-label="Issued">{i.issuedAt ? dateAu(i.issuedAt) : "Not recorded yet"}</td>
                      <td data-label="Amount" className={s.num}>{money(i.amountCents)}</td>
                      <td className={s.cellAct}><button className={BTN} onClick={() => invoice(i.id)}>View invoice<span className={s.srOnly}> {i.number}</span></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          <section className={s.card} aria-labelledby="bl-more">
            <h2 id="bl-more" className={s.title}>Software and agents</h2>
            <p className={s.meta}>Keys let your own software or an AI agent use your account.</p>
            <a className={s.link} href="/app/keys">API keys for software and agents</a>
          </section>

          <section className={`${s.card} ${s.danger}`} aria-labelledby="bl-data">
            <h2 id="bl-data" className={s.title}>Your data</h2>
            <p className={s.meta}>Download everything we hold about you, or delete your account.</p>
            <div className={s.actions}>
              <button className={BTN} onClick={exportData}>Download my data</button>
              <button className={`${BTN} pe-btn--danger`} onClick={del}>Delete my account</button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
