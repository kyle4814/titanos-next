"use client";

import "@/app/app/portal.css";

import Link from "next/link";
import { useId, useState } from "react";

export const inputStyle: React.CSSProperties = {
  width: "100%", minHeight: 48, padding: "0 12px", fontSize: 16, boxSizing: "border-box", color: "inherit",
  background: "rgba(10,11,13,0.7)", border: "1px solid var(--pe-line-gold)", borderRadius: 8,
};

export function TextField({ label, value, onChange, type = "text", name, autoComplete, placeholder, required = true }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; name: string; autoComplete: string; placeholder?: string; required?: boolean;
}) {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} name={name} autoComplete={autoComplete} required={required} value={value} placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)} style={inputStyle} />
    </>
  );
}

// Password input with a show/hide toggle. autoComplete is "current-password" (log in) or "new-password" (sign up, reset).
export function PasswordField({ label, value, onChange, autoComplete, name = "password", hint }: {
  label: string; value: string; onChange: (v: string) => void; autoComplete: "current-password" | "new-password"; name?: string; hint?: string;
}) {
  const id = useId();
  const [shown, setShown] = useState(false);
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <div style={{ display: "flex", gap: 8, alignItems: "stretch" }}>
        <input id={id} type={shown ? "text" : "password"} name={name} autoComplete={autoComplete} required value={value}
          onChange={(e) => onChange(e.target.value)} aria-describedby={hint ? `${id}-hint` : undefined}
          autoCapitalize="none" spellCheck={false} style={{ ...inputStyle, flex: 1, minWidth: 0 }} />
        <button type="button" className="pe-btn pe-btn--sm" aria-pressed={shown} onClick={() => setShown(!shown)} style={{ minHeight: 48 }}>{shown ? "Hide" : "Show"}</button>
      </div>
      {hint && <small id={`${id}-hint`} style={{ opacity: 0.75 }}>{hint}</small>}
    </>
  );
}

export function AuthCard({ onSubmit, children }: { onSubmit: (e: React.FormEvent) => void; children: React.ReactNode }) {
  return <form onSubmit={onSubmit} className="pp-card" style={{ width: "100%", maxWidth: 420, textAlign: "left" }}>{children}</form>;
}

export function AuthLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} style={{ color: "var(--pe-gold)", minHeight: 44, display: "inline-flex", alignItems: "center" }}>{children}</Link>;
}
