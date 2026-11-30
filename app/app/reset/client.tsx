"use client";

import "@/app/app/portal.css";

import { useEffect, useState } from "react";
import { MIN_PASSWORD, browserApi, errorText, resetPassword, resetTokenFromHash } from "@/lib/portal";
import { AuthCard, AuthLink, PasswordField } from "../login/authkit";

// The emailed link is /app/reset#token=...: read once from the fragment, then stripped from the address bar.
export default function ResetClient() {
  const [token, setToken] = useState<string | null | undefined>(undefined);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    setToken(resetTokenFromHash(window.location.hash));
    history.replaceState(null, "", window.location.pathname);
  }, []);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    if (password.length < MIN_PASSWORD) { setMsg(`Choose a password of at least ${MIN_PASSWORD} characters.`); return; }
    setBusy(true); setMsg("");
    resetPassword(browserApi(), token, password)
      .then(() => { window.location.href = "/app/billing"; })
      .catch((err) => { setBusy(false); setMsg(errorText(err)); });
  };
  return (
    <main className="pp-main pp-main--narrow pp-main--center">
      <h1>Choose a new password</h1>
      {token === undefined && <p role="status">Checking your link</p>}
      {token === null && (
        <>
          <p role="alert">This reset link is missing or incomplete. Request a new one.</p>
          <AuthLink href="/app/forgot">Request a new reset link</AuthLink>
        </>
      )}
      {token && (
        <AuthCard onSubmit={submit}>
          <PasswordField label="New password" value={password} onChange={setPassword} autoComplete="new-password" hint={`At least ${MIN_PASSWORD} characters.`} />
          <button type="submit" className="pe-btn pe-btn--gold" disabled={busy || !password} style={{ minHeight: 48 }}>{busy ? "Saving" : "Save password and log in"}</button>
          {msg && <p role="alert">{msg}</p>}
          {msg && <AuthLink href="/app/forgot">Request a new reset link</AuthLink>}
        </AuthCard>
      )}
    </main>
  );
}
