"use client";

import "@/app/app/portal.css";

import Link from "next/link";
import { useId, useState } from "react";
import { MIN_PASSWORD } from "@/lib/portal";
import styles from "./auth.module.css";

export { styles as authStyles };

// Plain client-side checks that run before a request. They never replace the server's answer.
export function emailError(v: string): string {
  const t = v.trim();
  if (!t) return "Enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return "That email address looks incomplete. Check it and try again.";
  return "";
}
export function passwordRules(pw: string): { ok: boolean; text: string }[] {
  return [{ ok: pw.length >= MIN_PASSWORD, text: `At least ${MIN_PASSWORD} characters` }];
}
export function passwordError(pw: string, forNew: boolean): string {
  if (!pw) return "Enter your password.";
  if (forNew && pw.length < MIN_PASSWORD) return `Choose a password of at least ${MIN_PASSWORD} characters.`;
  return "";
}

function FieldError({ id, text }: { id: string; text: string }) {
  return <p id={id} className={styles.fieldErr}><span aria-hidden="true">!</span><span>{text}</span></p>;
}

export function TextField({ label, value, onChange, type = "text", name, autoComplete, placeholder, required = true, error, help }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; name: string; autoComplete: string; placeholder?: string; required?: boolean;
  error?: string; help?: string;
}) {
  const id = useId();
  const described = [error ? `${id}-err` : "", help ? `${id}-help` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>{label}{!required && <span className={styles.optional}> (optional)</span>}</label>
      <input id={id} type={type} name={name} autoComplete={autoComplete} required={required} value={value} placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)} className={styles.input}
        aria-invalid={error ? true : undefined} aria-describedby={described} />
      {help && <p id={`${id}-help`} className={styles.help}>{help}</p>}
      {error && <FieldError id={`${id}-err`} text={error} />}
    </div>
  );
}

// Password input with a show/hide toggle. autoComplete is "current-password" (log in) or "new-password" (sign up, reset).
// showRules lists the password rules under the field, each with a text state so colour is never the only signal.
export function PasswordField({ label, value, onChange, autoComplete, name = "password", showRules = false, error }: {
  label: string; value: string; onChange: (v: string) => void; autoComplete: "current-password" | "new-password"; name?: string;
  showRules?: boolean; error?: string;
}) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const described = [error ? `${id}-err` : "", showRules ? `${id}-rules` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      <div className={styles.row}>
        <input id={id} type={shown ? "text" : "password"} name={name} autoComplete={autoComplete} required value={value}
          onChange={(e) => onChange(e.target.value)} aria-invalid={error ? true : undefined} aria-describedby={described}
          autoCapitalize="none" spellCheck={false} className={`${styles.input} ${styles.grow}`} />
        <button type="button" className={`pe-btn pe-btn--sm ${styles.toggle}`} aria-pressed={shown} onClick={() => setShown(!shown)}>{shown ? "Hide" : "Show"}</button>
      </div>
      {showRules && (
        <ul id={`${id}-rules`} className={styles.rules} aria-label="Password rules">
          {passwordRules(value).map((r) => (
            <li key={r.text} className={styles.rule} data-met={r.ok}>
              <span className={styles.mark} aria-hidden="true">{r.ok ? "+" : "-"}</span>
              <span>{r.text}<span className={styles.sr}>{r.ok ? ": met" : ": not met yet"}</span></span>
            </li>
          ))}
        </ul>
      )}
      {error && <FieldError id={`${id}-err`} text={error} />}
    </div>
  );
}

export function AuthCard({ onSubmit, children }: { onSubmit: (e: React.FormEvent) => void; children: React.ReactNode }) {
  return <form onSubmit={onSubmit} noValidate className={`pp-card ${styles.form}`}>{children}</form>;
}

// Plain-text error from the server or the network, never a raw code.
export function FormError({ text }: { text: string }) {
  return text ? <p role="alert" className={styles.formErr}>{text}</p> : null;
}

export function AuthLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className={styles.link}>{children}</Link>;
}
