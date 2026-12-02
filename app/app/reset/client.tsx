"use client";

import "@/app/app/portal.css";

import { useEffect, useState } from "react";
import { browserApi, errorText, resetPassword, resetTokenFromHash } from "@/lib/portal";
import { AuthCard, AuthLink, FormError, PasswordField, authStyles, passwordError } from "../login/authkit";

// The emailed link is /app/reset#token=...: read once from the fragment, then stripped from the address bar.
export default function ResetClient() {
  const [token, setToken] = useState<string | null | undefined>(undefined);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [pwErr, setPwErr] = useState("");
  useEffect(() => {
    setToken(resetTokenFromHash(window.location.hash));
    history.replaceState(null, "", window.location.pathname);
  }, []);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const fe = passwordError(password, true);
    setPwErr(fe);
    if (fe) { setMsg(""); return; }
    setBusy(true); setMsg("");
    resetPassword(browserApi(), token, password)
      .then(() => { window.location.href = "/app"; })
      .catch((err) => { setBusy(false); setMsg(errorText(err)); });
  };
  return (
    <main className="pp-main pp-main--narrow pp-main--center">
      <h1>Choose a new password</h1>
      {token === undefined && <p role="status" className={authStyles.status}>Checking your link</p>}
      {token === null && (
        <>
          <p role="alert" className={authStyles.formErr}>This reset link is missing or incomplete. Request a new one.</p>
          <AuthLink href="/app/forgot">Request a new reset link</AuthLink>
        </>
      )}
      {token && (
        <AuthCard onSubmit={submit}>
          <PasswordField label="New password" value={password} onChange={setPassword} autoComplete="new-password" showRules error={pwErr} />
          <button type="submit" className={`pe-btn pe-btn--gold ${authStyles.primary}`} disabled={busy} aria-busy={busy}>{busy ? "Saving your password" : "Save password and log in"}</button>
          <FormError text={msg} />
          {msg && <AuthLink href="/app/forgot">Request a new reset link</AuthLink>}
        </AuthCard>
      )}
    </main>
  );
}
