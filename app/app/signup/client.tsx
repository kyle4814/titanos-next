"use client";

import "@/app/app/portal.css";

import { useState } from "react";
import { MIN_PASSWORD, browserApi, errorText, signup } from "@/lib/portal";
import { AuthCard, AuthLink, PasswordField, TextField } from "../login/authkit";

export default function SignupClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < MIN_PASSWORD) { setMsg(`Choose a password of at least ${MIN_PASSWORD} characters.`); return; }
    setBusy(true); setMsg("");
    signup(browserApi(), email.trim(), password, name.trim() || undefined)
      .then(() => { window.location.href = "/app/billing"; })
      .catch((err) => { setBusy(false); setMsg(errorText(err)); });
  };
  return (
    <main className="pp-main pp-main--narrow pp-main--center">
      <h1>Create your account</h1>
      <AuthCard onSubmit={submit}>
        <TextField label="Your name (optional)" name="name" autoComplete="name" value={name} onChange={setName} required={false} />
        <TextField label="Your email" type="email" name="email" autoComplete="email" value={email} onChange={setEmail} placeholder="you@yourbusiness.com.au" />
        <PasswordField label="Password" value={password} onChange={setPassword} autoComplete="new-password" hint={`At least ${MIN_PASSWORD} characters.`} />
        <button type="submit" className="pe-btn pe-btn--gold" disabled={busy || !email.trim() || !password} style={{ minHeight: 48 }}>{busy ? "Creating" : "Create account"}</button>
        {msg && <p role="alert">{msg}</p>}
        <p style={{ margin: 0 }}>Already have an account? <AuthLink href="/app/login">Log in</AuthLink></p>
      </AuthCard>
    </main>
  );
}
