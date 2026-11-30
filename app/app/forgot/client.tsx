"use client";

import "@/app/app/portal.css";

import { useState } from "react";
import { browserApi, errorText, forgotPassword } from "@/lib/portal";
import { AuthCard, AuthLink, TextField } from "../login/authkit";

export default function ForgotClient() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"form" | "sending" | "sent">("form");
  const [msg, setMsg] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending"); setMsg("");
    forgotPassword(browserApi(), email.trim()).then(() => setState("sent")).catch((err) => { setState("form"); setMsg(errorText(err)); });
  };
  return (
    <main className="pp-main pp-main--narrow pp-main--center">
      <h1>Reset your password</h1>
      {state === "sent" ? (
        <p role="status">If an account exists for that email, a reset link is on its way. It is valid for a short time. Open it in this browser.</p>
      ) : (
        <AuthCard onSubmit={submit}>
          <p>Enter your email and we send you a link to choose a new password.</p>
          <TextField label="Your email" type="email" name="email" autoComplete="email" value={email} onChange={setEmail} placeholder="you@yourbusiness.com.au" />
          <button type="submit" className="pe-btn pe-btn--gold" disabled={state === "sending" || !email.trim()} style={{ minHeight: 48 }}>{state === "sending" ? "Sending" : "Send reset link"}</button>
          {msg && <p role="alert">{msg}</p>}
        </AuthCard>
      )}
      <AuthLink href="/app/login">Back to log in</AuthLink>
    </main>
  );
}
