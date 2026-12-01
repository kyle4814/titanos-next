"use client";

import "@/app/app/portal.css";
import styles from "./connect.module.css";
import { useEffect, useState } from "react";
import { browserApi, call, signedIn, errorText } from "@/lib/portal";
import { SITE } from "@/lib/config";
import { EmptyState, ErrorState, Skeleton } from "@/components/app/ui";
import { CONNECTORS, connectorState, requestMailto } from "./connectors";

type Status = "loading" | "signedout" | "ready" | "error";

export default function ConnectClient() {
  const [status, setStatus] = useState<Status>("loading");
  const [verified, setVerified] = useState<string[]>([]);
  const [err, setErr] = useState("");
  const load = () => {
    const api = browserApi();
    setStatus("loading");
    if (!signedIn(api)) { setStatus("signedout"); return; }
    call(api, "GET", "/domains")
      .then((r: { domains: { domain: string; verified: boolean }[] }) => { setVerified(r.domains.filter((d) => d.verified).map((d) => d.domain)); setStatus("ready"); })
      .catch((e) => { setErr(errorText(e)); setStatus("error"); });
  };
  useEffect(load, []);

  return (
    <main className="pp-main pp-main--narrow">
      <h1>Connectors</h1>
      <p>One place for the tools you already use. Only connections that are really working are marked Connected. For the rest, tell us you want it and we will tell you when it is ready.</p>
      {status === "loading" && <Skeleton count={3} height={110} />}
      {status === "signedout" && <EmptyState title="Sign in to see your connections" body="Your connections show here once you are signed in." action={<a className="pe-btn pe-btn--gold pe-btn--sm" href="/app/login">Log in or create your account</a>} />}
      {status === "error" && <ErrorState message={err || "We could not load your connections."} onRetry={load} />}
      {status === "ready" && (
        <ul className={styles.list}>
          {CONNECTORS.map((c) => {
            const st = connectorState(c, verified.length);
            return (
              <li key={c.id} className={styles.item} data-connector={c.id} data-state={st}>
                <div className={styles.head}>
                  <h2>{c.name}</h2>
                  <span className={`${styles.pill} ${st === "connected" ? styles.on : ""}`}>{st === "connected" ? "Connected" : st === "not_connected" ? "Not connected" : "Not available yet"}</span>
                </div>
                <p className="pp-dim">{c.what}</p>
                {st === "connected" && <p>Verified: {verified.join(", ")}</p>}
                {st === "not_connected" && <p><a className="pe-btn pe-btn--dark pe-btn--sm" href="/app/estate">Add and verify your domain</a></p>}
                {st === "request" && <p><a className="pe-btn pe-btn--dark pe-btn--sm" href={requestMailto(c, SITE.KYLE_EMAIL)}>Request this connector</a></p>}
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
