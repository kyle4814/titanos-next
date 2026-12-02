"use client";

import "@/app/app/portal.css";
import styles from "./shop.module.css";

import { useEffect, useState } from "react";
import { browserApi, call, errorText, signedIn, startCheckout } from "@/lib/portal";
import { SITE } from "@/lib/config";
import { EmptyState, ErrorState, Skeleton } from "@/components/app/ui";
import { GROUPS, SHOP, priceLabel, type ShopItem } from "./shop-data";

interface Dom { id: string; domain: string; verified: boolean }

export default function ShopClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [domains, setDomains] = useState<Dom[]>([]);
  const [domain, setDomain] = useState("");
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState("");
  const [loadErr, setLoadErr] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () => {
    const ok = signedIn(browserApi());
    setAuthed(ok);
    if (!ok) { setLoading(false); return; }
    setLoading(true); setLoadErr("");
    call(browserApi(), "GET", "/domains")
      .then((r) => { const v = (r.domains as Dom[]).filter((d) => d.verified); setDomains(v); if (v[0]) setDomain(v[0].domain); })
      .catch((e) => setLoadErr(errorText(e)))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const buy = async (i: ShopItem) => {
    if (busy) return;
    setBusy(i.id); setMsg("");
    try { const r = await startCheckout(browserApi(), i.id, i.needsDomain ? domain : undefined); window.location.href = r.checkoutUrl; }
    catch (e) { setMsg(errorText(e)); setBusy(""); }
  };

  const needsDomainFirst = (i: ShopItem) => i.needsDomain && !domain;

  return (
    <main className="pp-main">
      <h1>Shop</h1>
      <p className="pp-dim">Add to your account. You pay on Stripe and your purchases and invoices appear under <a href="/app/billing">Billing</a>.</p>
      {authed === false && <p role="status" className={styles.note}>Sign in to buy. <a href="/app/login">Log in or create your account</a>.</p>}
      {msg && <p role="alert" className="pp-bad">{msg}</p>}
      {authed && loadErr && <ErrorState title="We could not load your domains" message={loadErr} onRetry={load} />}
      {authed && loading && <Skeleton height={76} />}
      {authed && !loading && !loadErr && (
        <div className={styles.domainBar}>
          {domains.length > 0 ? (<>
            <label htmlFor="shop-domain">Domain for protection products</label>
            <select id="shop-domain" value={domain} onChange={(e) => setDomain(e.target.value)}>
              {domains.map((d) => <option key={d.id} value={d.domain}>{d.domain}</option>)}
            </select>
          </>) : (
            <EmptyState title="No verified domain yet" body={<>Protection products need a domain you have proved you own. <a href="/app/estate">Add and verify a domain</a> first. AI partners and leads can be bought now.</>} />
          )}
        </div>
      )}
      {GROUPS.map((g) => (
        <section key={g} aria-labelledby={`shop-${g}`}>
          <h2 id={`shop-${g}`}>{g}</h2>
          <div className={styles.grid}>
            {SHOP.filter((i) => i.group === g).map((i) => (
              <article key={i.id} className={styles.card} data-product={i.id}>
                <h3 className={styles.name}>{i.name}</h3>
                <p className={styles.price}>{priceLabel(i)}</p>
                <p className={styles.value}>{i.value}</p>
                {i.terms && <p className={styles.terms}>{i.terms}</p>}
                <button type="button" className={`pe-btn pe-btn--gold pe-btn--sm ${styles.buy}`} disabled={!authed || !!busy || needsDomainFirst(i)} onClick={() => buy(i)}>
                  {busy === i.id ? "Opening Stripe..." : `Buy ${i.name}`}
                </button>
              </article>
            ))}
          </div>
        </section>
      ))}
      <p className={styles.note}>Prices in AUD. Something custom? Email <a href={`mailto:${SITE.KYLE_EMAIL}`}>{SITE.KYLE_EMAIL}</a>.</p>
    </main>
  );
}
