"use client";

import "@/app/app/portal.css";

import { useState } from "react";
import { browserApi, errorText, forgotPassword } from "@/lib/portal";
import { AuthCard, AuthLink, FormError, TextField, authStyles, emailError } from "../login/authkit";

export default function ForgotClient() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"form" | "sending" | "sent">("form");
  const [msg, setMsg] = useState("");
  const [emailErr, setEmailErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const fe = emailError(email);
    setEmailErr(fe);
    if (fe) { setMsg(""); return; }
    setState("sending"); setMsg("");
    forgotPassword(browserApi(), email.trim()).then(() => setState("sent")).catch((err) => { setState("form"); setMsg(errorText(err)); });
  };
  return (
    <main className="pp-main pp-main--narrow pp-main--center">
      <h1>Reset your password</h1>
      {state === "sent" ? (
        <p role="status" className={authStyles.status}>If an account exists for that email, a reset link is on its way. It is valid for a short time. Open it in this browser.</p>
      ) : (
        <AuthCard onSubmit={submit}>
          <p className={authStyles.lede}>Enter your email and we send you a link to choose a new password.</p>
          <TextField label="Your email" type="email" name="email" autoComplete="email" value={email} onChange={setEmail} placeholder="you@yourbusiness.com.au" error={emailErr} />
          <button type="submit" className={`pe-btn pe-btn--gold ${authStyles.primary}`} disabled={state === "sending"} aria-busy={state === "sending"}>{state === "sending" ? "Sending reset link" : "Send reset link"}</button>
          <FormError text={msg} />
        </AuthCard>
      )}
      <AuthLink href="/app/login">Back to log in</AuthLink>
    </main>
  );
}
