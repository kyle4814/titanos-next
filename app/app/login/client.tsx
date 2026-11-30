"use client";

import "@/app/app/portal.css";

import { useEffect, useState } from "react";
import { browserApi, completeLogin, confirmSignup, errorText, loginPassword, loginTokenFromHash, requestLogin, signupTokenFromHash } from "@/lib/portal";
import { AuthCard, AuthLink, PasswordField, TextField } from "./authkit";

// Standard login: email + password. The emailed login link is kept as a secondary door. The link is /app/login#token=...:
// the token sits in the URL fragment so it never reaches any server log.
type State = "working" | "form" | "sending" | "magic" | "sent" | "done" | "error";
export default function LoginClient() {
  const [state, setState] = useState<State>("working");
  const [msg, setMsg] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [useLink, setUseLink] = useState(false);
  useEffect(() => {
    const h = window.location.hash;
    if (/reset=pr_/.test(h)) { window.location.replace("/app/reset" + h); return; } // reset link lands here; the reset page reads and strips it
    const signupTok = signupTokenFromHash(h);
    const token = signupTok ?? loginTokenFromHash(h);
    if (!token) { setState("form"); return; }
    history.replaceState(null, "", window.location.pathname);
    (signupTok ? confirmSignup : completeLogin)(browserApi(), token).then(() => { setState("done"); window.location.href = "/app/billing"; }).catch((e) => { setState("error"); setMsg(errorText(e)); });
  }, []);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending"); setMsg("");
    if (useLink) {
      requestLogin(browserApi(), email.trim()).then(() => setState("sent")).catch((err) => { setState("form"); setMsg(errorText(err)); });
      return;
    }
    loginPassword(browserApi(), email.trim(), password).then(() => { setState("done"); window.location.href = "/app/billing"; }).catch((err) => { setState("form"); setMsg(errorText(err)); });
  };
  const formShown = state === "form" || state === "sending" || state === "error";
  return (
    <main className="pp-main pp-main--narrow pp-main--center">
      <h1>{state === "working" ? "Signing you in" : state === "done" ? "Signed in" : useLink ? "Email me a login link" : "Log in"}</h1>
      {formShown && (
        <AuthCard onSubmit={submit}>
          <TextField label="Your email" type="email" name="email" autoComplete="email" value={email} onChange={setEmail} placeholder="you@yourbusiness.com.au" />
          {!useLink && <PasswordField label="Password" value={password} onChange={setPassword} autoComplete="current-password" />}
          <button type="submit" className="pe-btn pe-btn--gold" disabled={state === "sending" || !email.trim() || (!useLink && !password)} style={{ minHeight: 48 }}>
            {state === "sending" ? "Please wait" : useLink ? "Send my login link" : "Log in"}
          </button>
          {msg && <p role="alert">{msg}</p>}
          {!useLink && <AuthLink href="/app/forgot">Forgot password?</AuthLink>}
          <button type="button" className="pe-btn pe-btn--sm" onClick={() => { setUseLink(!useLink); setMsg(""); }} style={{ minHeight: 44 }}>
            {useLink ? "Use my password instead" : "Email me a login link instead"}
          </button>
          <p style={{ margin: 0 }}>New here? <AuthLink href="/app/signup">Create an account</AuthLink></p>
        </AuthCard>
      )}
      {state === "sent" && <p role="status">Check your inbox for your login link (valid 15 minutes). Open it in this browser.</p>}
      {!formShown && msg && <p role="alert">{msg}</p>}
    </main>
  );
}
