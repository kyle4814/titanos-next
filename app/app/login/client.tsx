"use client";

import "@/app/app/portal.css";

import { useEffect, useState } from "react";
import { browserApi, completeLogin, errorText, loginTokenFromHash, requestLogin } from "@/lib/portal";

// One passwordless door: the first verified link creates the account (portal-api requestLogin/verifyLogin), so log in and
// sign up are the same form. The emailed link is /app/login#token=...: the token sits in the URL fragment so it never reaches any server log.
export default function LoginClient() {
  const [state, setState] = useState<"working" | "form" | "sending" | "sent" | "done" | "error">("working");
  const [msg, setMsg] = useState("");
  const [email, setEmail] = useState("");
  useEffect(() => {
    const token = loginTokenFromHash(window.location.hash);
    if (!token) { setState("form"); return; }
    history.replaceState(null, "", window.location.pathname);
    completeLogin(browserApi(), token).then(() => { setState("done"); window.location.href = "/app/billing"; }).catch((e) => { setState("error"); setMsg(errorText(e)); });
  }, []);
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending"); setMsg("");
    requestLogin(browserApi(), email.trim()).then(() => setState("sent")).catch((err) => { setState("form"); setMsg(errorText(err)); });
  };
  const formShown = state === "form" || state === "sending" || state === "error";
  return (
    <main className="pp-main pp-main--narrow pp-main--center">
      <h1>{state === "working" ? "Signing you in" : state === "done" ? "Signed in" : "Log in or create your account"}</h1>
      {formShown && (
        <form onSubmit={send} className="pp-card" style={{ width: "100%", maxWidth: 420, textAlign: "left" }}>
          <p>New or returning, enter your email and we send you a login link. No password. The first link creates your account.</p>
          <label htmlFor="login-email">Your email</label>
          <input id="login-email" type="email" name="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@yourbusiness.com.au"
            style={{ width: "100%", minHeight: 48, padding: "0 12px", fontSize: 16, boxSizing: "border-box", color: "inherit", background: "rgba(10,11,13,0.7)", border: "1px solid var(--pe-line-gold)", borderRadius: 8 }} />
          <button type="submit" className="pe-btn pe-btn--gold" disabled={state === "sending" || !email.trim()} style={{ minHeight: 48 }}>{state === "sending" ? "Sending" : "Email me a login link"}</button>
        </form>
      )}
      {state === "sent" && <p role="status">Check your inbox for your login link (valid 15 minutes). Open it in this browser.</p>}
      {msg && <p role="alert">{msg}</p>}
    </main>
  );
}
