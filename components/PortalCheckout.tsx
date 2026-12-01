"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { pickProduct } from "@/lib/orderPick";
import { MIN_PASSWORD, addDomain, browserApi, errorText, loginPassword, requestLogin, signedIn, signup, startCheckout, verifyDomain } from "@/lib/portal";
import css from "./PortalCheckout.module.css";

export interface CheckoutProduct { id: string; label: string; needsDomain: boolean }

// One path for every paid offer: sign in with email and password (or create an account, or use an email link), prove the domain (where the offer touches one), pay on Stripe.
export default function PortalCheckout({ heading, products }: { heading: string; products: CheckoutProduct[] }) {
  const [product, setProduct] = useState(products[0].id);
  const [step, setStep] = useState<"auth" | "sent" | "confirm" | "buy">("auth");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [shown, setShown] = useState(false);
  const [domain, setDomain] = useState("");
  const [record, setRecord] = useState<{ id: string; name: string; value: string; verified: boolean } | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const chosen = products.find((p) => p.id === product)!;
  const blocked = chosen.needsDomain && !record?.verified;

  useEffect(() => { if (signedIn(browserApi())) setStep("buy"); }, []);
  // Marketing links say which offer they mean (?tier=ops, ?plan=annual): preselect it, never silently default to the first.
  useEffect(() => { setProduct(pickProduct(products.map((p) => p.id), window.location.search)); }, [products]);

  async function run(fn: () => Promise<void>) {
    if (busy) return;
    setBusy(true); setMsg("");
    try { await fn(); } catch (e) { setMsg(errorText(e)); } finally { setBusy(false); }
  }
  const submitAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "signup" && password.length < MIN_PASSWORD) { setMsg(`Choose a password of at least ${MIN_PASSWORD} characters.`); return; }
    return run(async () => {
      if (mode === "login") { await loginPassword(browserApi(), email.trim(), password); setPassword(""); setStep("buy"); }
      else { await signup(browserApi(), email.trim(), password); setPassword(""); setStep("confirm"); }
    });
  };
  const sendLink = () => run(async () => { await requestLogin(browserApi(), email.trim()); setStep("sent"); });
  const addDom = () => run(async () => { const d = await addDomain(browserApi(), domain); setRecord({ id: d.id, name: d.record.name, value: d.record.value, verified: d.verified }); });
  const check = () => run(async () => { const d = await verifyDomain(browserApi(), record!.id); setRecord({ ...record!, verified: d.verified }); });
  const pay = () => run(async () => { const r = await startCheckout(browserApi(), product, chosen.needsDomain ? domain : undefined); window.location.href = r.checkoutUrl; });

  return (
    <div className={css.wrap}>
      <div className={css.box}>
        <h2 className={css.heading}>{heading}</h2>
        <fieldset className={css.fieldset}>
          <legend className={css.legend}>Choose</legend>
          {products.map((p) => (
            <label key={p.id} className={css.radio}>
              <input type="radio" name="product" value={p.id} checked={product === p.id} onChange={() => setProduct(p.id)} />
              {p.label}
            </label>
          ))}
        </fieldset>

        {step === "auth" && (
          <form className={css.form} onSubmit={submitAuth}>
            <h3 className={css.heading}>{mode === "login" ? "Log in to continue" : "Create your account"}</h3>
            <label className={css.label}>Your email
              <input className={css.input} type="email" name="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@yourbusiness.com.au" />
            </label>
            <label className={css.label}>Password
              <span className={css.pwRow}>
                <input className={css.input} type={shown ? "text" : "password"} name="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  autoComplete={mode === "login" ? "current-password" : "new-password"} autoCapitalize="none" spellCheck={false} />
                <button type="button" className={css.ghost} aria-pressed={shown} onClick={() => setShown(!shown)}>{shown ? "Hide" : "Show"}</button>
              </span>
              {mode === "signup" && <small className={css.small}>At least {MIN_PASSWORD} characters. We email a link to confirm your address.</small>}
            </label>
            <button type="submit" disabled={busy || !email || !password} className={css.btn}>{mode === "login" ? "LOG IN AND CONTINUE →" : "CREATE MY ACCOUNT →"}</button>
            <button type="button" className={css.link} onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMsg(""); }}>
              {mode === "login" ? "Create an account" : "I already have an account"}
            </button>
            <button type="button" className={css.link} onClick={sendLink} disabled={busy || !email}>Email me a login link instead</button>
            {mode === "login" && <Link href="/app/forgot" className={css.small}>Forgot your password?</Link>}
            <small className={css.small}>One login for scans, billing and invoices.</small>
          </form>
        )}

        {step === "sent" && (
          <p className={css.text}>Check your inbox for a login link (valid 15 minutes). Open it in this browser, then come back to this page to pay.</p>
        )}

        {step === "confirm" && (
          <p className={css.text}>Check your inbox for a link to confirm your email address. Open it in this browser, then come back to this page to pay.</p>
        )}

        {step === "buy" && (<>
          {chosen.needsDomain && (<>
            <label className={css.label}>Domain you own
              <input className={css.input} value={domain} onChange={(e) => { setDomain(e.target.value); setRecord(null); }} placeholder="yourbusiness.com.au" />
            </label>
            {!record && <button type="button" onClick={addDom} disabled={busy || !domain} className={css.btn}>GET MY VERIFICATION RECORD</button>}
            {record && !record.verified && (<>
              <p className={css.text}>Add this DNS TXT record, then check. It proves the site is yours, so nobody else can order work on your domain.</p>
              <pre className={`${css.input} ${css.record}`}>{`Type: TXT\nName: ${record.name}\nValue: ${record.value}`}</pre>
              <button type="button" onClick={check} disabled={busy} className={css.btn}>CHECK MY RECORD</button>
            </>)}
            {record?.verified && <p className={css.ok}>Domain verified.</p>}
          </>)}
          <button type="button" onClick={pay} disabled={busy || blocked} className={css.btn}>PAY SECURELY WITH STRIPE →</button>
          <small className={css.small}>Stripe takes your card; we never see it. Refunds and cancellation follow the <Link href="/terms">terms</Link>. <Link href="/app/billing">Billing, invoices and your data</Link>.</small>
        </>)}
        {msg && <p role="alert" className={css.err}>{msg}</p>}
      </div>
    </div>
  );
}
