"use client";

import "@/app/app/portal.css";

import { useState } from "react";
import { browserApi, errorText, signup } from "@/lib/portal";
import { AuthCard, AuthLink, FormError, PasswordField, TextField, authStyles, emailError, passwordError } from "../login/authkit";

export default function SignupClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  const [errs, setErrs] = useState<{ email?: string; password?: string }>({});
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const fe = { email: emailError(email), password: passwordError(password, true) };
    setErrs({ email: fe.email || undefined, password: fe.password || undefined });
    if (fe.email || fe.password) { setMsg(""); return; }
    setBusy(true); setMsg("");
    signup(browserApi(), email.trim(), password, name.trim() || undefined)
      .then(() => { setBusy(false); setSent(true); })
      .catch((err) => { setBusy(false); setMsg(errorText(err)); });
  };
  return (
    <main className="pp-main pp-main--narrow pp-main--center">
      <h1>Create your account</h1>
      {sent ? <p role="status" className={authStyles.status}>Check your inbox. If that email can be used, we have sent a link to confirm it (valid 60 minutes). Open it in this browser to finish creating your account.</p> : <AuthCard onSubmit={submit}>
        <TextField label="Your name (optional)" name="name" autoComplete="name" value={name} onChange={setName} required={false} />
        <TextField label="Your email" type="email" name="email" autoComplete="email" value={email} onChange={setEmail} placeholder="you@yourbusiness.com.au" error={errs.email} />
        <PasswordField label="Password" value={password} onChange={setPassword} autoComplete="new-password" showRules error={errs.password} />
        <button type="submit" className={`pe-btn pe-btn--gold ${authStyles.primary}`} disabled={busy} aria-busy={busy}>{busy ? "Creating your account" : "Create account"}</button>
        <FormError text={msg} />
        <p className={authStyles.foot}>Already have an account? <AuthLink href="/app/login">Log in</AuthLink></p>
      </AuthCard>}
    </main>
  );
}
