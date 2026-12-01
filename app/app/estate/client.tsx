"use client";

import "@/app/app/portal.css";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ApiError, addDomain, browserApi, call, errorText, signedIn, verifyDomain } from "@/lib/portal";
import { listOwnerDomains, type DomainRow } from "@/lib/owner";
import * as ent from "@/lib/portal-ent";
import DomainList, { type EstateAsset } from "./domains";
import styles from "./estate.module.css";

type Phase = "loading" | "signedout" | "error" | "ready";
type OwnerDomain = { id: string; domain: string; verified: boolean };

// Estate view. Every figure comes from the API. The scan source is shown as the API labels it (SYNTHETIC for the test
// adapter, LIVE passive DNS for dnsScan), never rewritten into something firmer. Level and open quests come from the owner
// API when it has a row for the domain; otherwise the card says "not recorded yet" and the tile says Unknown, never 0.
export default function EstateClient() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [loadErr, setLoadErr] = useState("");
  const [tenants, setTenants] = useState<ent.Tenant[]>([]);
  const [tid, setTid] = useState("");
  const [view, setView] = useState<any>(null);
  const [owner, setOwner] = useState<DomainRow[] | null>(null);
  const [mine, setMine] = useState<OwnerDomain[]>([]);
  const [mode, setMode] = useState<"cards" | "table">("cards");
  const [busyId, setBusyId] = useState("");
  const [domain, setDomain] = useState("");
  const [adding, setAdding] = useState(false);
  const [rec, setRec] = useState<{ name: string; value: string } | null>(null);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("viewer");
  const [slug, setSlug] = useState("");
  const [msg, setMsg] = useState("");
  const api = () => browserApi();
  const act = async (fn: () => Promise<void>) => { try { setMsg(""); await fn(); } catch (e) { setMsg(errorText(e)); } };

  const loadTenant = useCallback(async (id: string) => { setView(await ent.estate(api(), id)); }, []);
  const loadOwner = useCallback(async () => {
    try { setOwner((await listOwnerDomains(api())).domains); } catch { setOwner(null); }
  }, []);
  const loadMine = useCallback(async () => {
    try { setMine((await call(api(), "GET", "/domains")).domains as OwnerDomain[]); } catch { setMine([]); }
  }, []);

  const boot = useCallback(async () => {
    setPhase("loading"); setLoadErr("");
    try {
      const done = await ent.finishSso(api(), window.location.hash, window.sessionStorage);
      if (done) window.history.replaceState(null, "", window.location.pathname);
      if (!signedIn(api())) { setPhase("signedout"); return; }
      const [r] = await Promise.all([ent.myTenants(api()), loadOwner(), loadMine()]);
      const list = r.tenants.filter((t) => t.kind !== "partner");
      setTenants(list);
      const first = done?.tenantId ?? list[0]?.id;
      if (first) { setTid(first); await loadTenant(first); }
      setPhase("ready");
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) { setPhase("signedout"); return; }
      setLoadErr(typeof navigator !== "undefined" && navigator.onLine === false ? "You look offline. Check the connection and try again." : errorText(e));
      setPhase("error");
    }
  }, [loadOwner, loadMine, loadTenant]);
  useEffect(() => { boot(); }, [boot]);

  const me = tenants.find((t) => t.id === tid);
  const admin = !!view ? me?.role === "admin" : true;   // no tenant: the signed-in account owns its own domains
  const byDomain = new Map((owner ?? []).map((d) => [d.domain.toLowerCase(), d]));
  const enrich = (a: EstateAsset): EstateAsset => {
    const o = byDomain.get((a.domain ?? a.label).toLowerCase());
    return o ? { ...a, level: o.level, levelName: o.levelName, openQuests: o.openQuests } : a;
  };
  const assets: EstateAsset[] = view
    ? (view.assets as EstateAsset[]).map(enrich)
    : mine.map((m) => enrich({ id: m.id, label: m.domain, domain: m.domain, verified: m.verified }));
  const verified = view ? view.totals.verified as number : assets.filter((a) => a.verified === true).length;
  const questKnown = owner !== null && assets.some((a) => a.openQuests !== undefined);
  const openQuests = assets.reduce((n, a) => n + (a.openQuests ?? 0), 0);

  const onVerify = (a: EstateAsset) => act(async () => {
    setBusyId(a.id);
    try {
      if (view) { await ent.verifyAsset(api(), tid, a.id); await loadTenant(tid); } else { await verifyDomain(api(), a.id); await loadMine(); }
    } finally { setBusyId(""); }
  });
  const onAdd = () => act(async () => {
    setAdding(true);
    try {
      const r = view ? await ent.addAsset(api(), tid, domain) : await addDomain(api(), domain);
      setRec(r.record ?? null);
      if (view) await loadTenant(tid); else await loadMine();
      setDomain("");
    } finally { setAdding(false); }
  });

  const addCard = (
    <section className={styles.add} aria-labelledby="add-h">
      <h2 id="add-h">Add a domain</h2>
      {admin ? (<>
        <p className={styles.sub}>We only scan a domain after you prove you own it with a DNS record. Nothing is changed on your servers.</p>
        <div className={styles.field}>
          <label htmlFor="add-domain">Domain</label>
          <input id="add-domain" name="domain" inputMode="url" autoCapitalize="none" autoCorrect="off" placeholder="example.com.au" value={domain} onChange={(e) => setDomain(e.target.value)} />
        </div>
        <div className={styles.btns}>
          <button type="button" className="pe-btn pe-btn--gold pe-btn--sm" disabled={adding || !domain.trim()} onClick={onAdd}>{adding ? "Adding..." : "Add domain"}</button>
        </div>
        {rec && <p className={`${styles.sub} ${styles.rec}`} role="status">Publish a TXT record named <code>{rec.name}</code> with the value <code>{rec.value}</code>, then press Verify on the domain.</p>}
      </>) : <p className={styles.sub}>Only an admin of this organisation can add domains. Ask an admin to add it.</p>}
    </section>
  );

  const sso = (
    <section className="pe-card pe-card--pad pp-card" aria-labelledby="sso-h">
      <h2 id="sso-h">Single sign-on</h2>
      <div className={styles.field}>
        <label htmlFor="sso-slug">Organisation address</label>
        <input id="sso-slug" placeholder="organisation address" value={slug} onChange={(e) => setSlug(e.target.value.trim().toLowerCase())} />
      </div>
      <div className={styles.btns}>
        <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={!slug} onClick={() => act(async () => { window.location.href = await ent.startSso(api(), slug, window.sessionStorage); })}>Sign in with SSO</button>
      </div>
    </section>
  );

  return (
    <main className={`pp-main ${styles.page}`}>
      <header className={styles.head}>
        <span className={styles.eyebrow}>Your domains</span>
        <h1>Domains</h1>
        <p className={styles.lede}>Every domain in your account, with its level and what is still open. Nothing is scanned until you prove you own the domain.</p>
      </header>
      {msg && <p className={styles.status} role="status">{msg}</p>}

      {phase === "loading" && (
        <div role="status" aria-live="polite">
          <span className={styles.hide}>Loading</span>
          <div className={styles.tiles} aria-hidden="true">{[0, 1, 2].map((i) => <div key={i} className={`${styles.skel} ${styles.skelTile}`} />)}</div>
          <div className={styles.cards} style={{ marginTop: 16 }} aria-hidden="true">{[0, 1, 2].map((i) => <div key={i} className={styles.skel} />)}</div>
        </div>
      )}

      {phase === "error" && (
        <div className={styles.err} role="alert">
          <h3>We could not load this</h3>
          <p>{loadErr}</p>
          <button type="button" className={`pe-btn pe-btn--dark pe-btn--sm ${styles.retry}`} onClick={boot}>Try again</button>
        </div>
      )}

      {phase === "signedout" && (<>
        <div className={styles.empty}>
          <h3>Sign in to see your domains</h3>
          <p>Your domains, their levels and your open quests show here once you are signed in.</p>
          <Link href="/app/login" className="pe-btn pe-btn--gold pe-btn--sm">Log in</Link>
        </div>
        {sso}
      </>)}

      {phase === "ready" && (<>
        <section className={styles.tiles} aria-label="Summary">
          <div className={styles.tile}><span className={styles.label}>Domains</span><p className={styles.big}>{assets.length}</p><p className={styles.sub}>{view ? view.tenant.name : "In your account"}</p></div>
          <div className={styles.tile}><span className={styles.label}>Verified</span><p className={styles.big}>{verified}</p><p className={styles.sub}>{assets.length - verified > 0 ? `${assets.length - verified} not verified yet` : assets.length ? "All verified" : "None yet"}</p></div>
          <div className={styles.tile}><span className={styles.label}>Open quests</span>{questKnown ? <p className={styles.big}>{openQuests}</p> : <p className={`${styles.big} ${styles.bigUnk}`}>Unknown</p>}<p className={styles.sub}>{questKnown ? "Across scanned domains" : "Not recorded yet. Quests appear after a first scan."}</p></div>
        </section>
        {view && (
          <p className={styles.cap}>
            Critical {view.totals.critical}, high {view.totals.high}, medium {view.totals.medium}, low {view.totals.low}. Average score {view.totals.averageScore ?? "n/a"}
            {view.totals.unknown ? `. ${view.totals.unknown} could not be read just now (UNKNOWN, not a pass or a fail)` : ""}. Data source: {view.dataSource}
          </p>
        )}
        {tenants.length > 1 && (
          <div className={styles.field}>
            <label htmlFor="org">Organisation</label>
            <select id="org" style={{ minHeight: 44 }} value={tid} onChange={(e) => { const v = e.target.value; setTid(v); act(async () => { await loadTenant(v); }); }}>{tenants.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
          </div>
        )}

        <div className={styles.bar}>
          <h2>Your domains</h2>
          {assets.length > 0 && (
            <div className={styles.toggle} role="group" aria-label="View">
              <button type="button" aria-pressed={mode === "cards"} onClick={() => setMode("cards")}>Cards</button>
              <button type="button" aria-pressed={mode === "table"} onClick={() => setMode("table")}>Table</button>
            </div>
          )}
        </div>
        {assets.length === 0
          ? <div className={styles.empty}><h3>No domains yet</h3><p>Add your first domain below. Once you prove you own it, the first scan runs and its level shows here.</p></div>
          : <DomainList view={mode} assets={assets} admin={admin} busyId={busyId} onVerify={onVerify} />}

        {view && admin && (
          <section className="pe-card pe-card--pad pp-card" aria-labelledby="inv-h">
            <h2 id="inv-h">Invite a member</h2>
            <div className={styles.field}><label htmlFor="inv-email">Email</label><input id="inv-email" type="email" placeholder="name@company.com.au" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div className={styles.field}><label htmlFor="inv-role">Role</label><select id="inv-role" style={{ minHeight: 44 }} value={role} onChange={(e) => setRole(e.target.value)}><option>viewer</option><option>analyst</option><option>admin</option></select></div>
            <div className={styles.btns}><button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={!email.trim()} onClick={() => act(async () => { await ent.invite(api(), tid, email, role); setMsg("Invite sent. It is valid for 7 days."); })}>Invite</button></div>
          </section>
        )}
        {sso}
        {addCard}
      </>)}
    </main>
  );
}
