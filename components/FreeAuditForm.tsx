"use client";

// Free privacy audit request form. Backend is chosen in lib/forms.ts (Worker API /audit, mailto link if the API is down).
import { useState, type FormEvent } from "react";
import {
  BUSINESS_TYPES, FORM_CONFIG, buildMailto, buildPayload, endpointFor, pushEvent, validateAudit, type AuditInput,
} from "@/lib/forms";

type Status = "idle" | "submitting" | "done-mailto" | "done" | "error";

export default function FreeAuditForm({ source, idPrefix = "fa" }: { source: string; idPrefix?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mailto, setMailto] = useState("");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "submitting") return;
    const d = new FormData(ev.currentTarget);
    const v: AuditInput = {
      url: String(d.get("url") || ""),
      name: String(d.get("name") || ""),
      email: String(d.get("email") || ""),
      businessType: String(d.get("businessType") || ""),
      message: String(d.get("message") || ""),
      honeypot: String(d.get("company_website") || ""),
      source,
    };
    const next = validateAudit(v);
    setErrors(next);
    if (Object.keys(next).length) return;
    // Honeypot filled: a bot. Show the thank-you state, send nothing, count nothing.
    if (v.honeypot) { setStatus("done"); return; }

    const endpoint = endpointFor();
    if (!endpoint) {
      const href = buildMailto(v);
      setMailto(href);
      pushEvent("free_audit_submit", { form_source: source, business_type: v.businessType, method: "mailto" });
      setStatus("done-mailto");
      window.location.href = href;
      return;
    }
    setStatus("submitting");
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 10000);
      const res = await fetch(endpoint, {
        signal: ctl.signal,
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(buildPayload(v)),
      });
      clearTimeout(t);
      if (!res.ok) throw new Error(String(res.status));
      pushEvent("free_audit_submit", { form_source: source, business_type: v.businessType, method: FORM_CONFIG.provider });
      setStatus("done");
    } catch {
      setMailto(buildMailto(v));
      setStatus("error");
    }
  }

  if (status === "done" || status === "done-mailto") {
    return (
      <div role="status" aria-live="polite" className="pe-card pe-card--pad" data-analytics="free-audit-thanks">
        <h3 style={{ margin: "0 0 8px" }}>Thank you. Your audit request is in.</h3>
        <p style={{ margin: 0, lineHeight: 1.65 }}>
          {status === "done-mailto"
            ? "Your email app should have opened with the request filled in. Press send there to finish. If nothing opened, "
            : "We will reply by email within one business day with what we find. "}
          {status === "done-mailto" && (<><a href={mailto}>open the email again</a> or write to {FORM_CONFIG.to}.</>)}
        </p>
      </div>
    );
  }

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`${idPrefix}-${name}`} style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>{label}</label>
      <input id={`${idPrefix}-${name}`} name={name} required aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${idPrefix}-${name}-err` : undefined}
        style={{ width: "100%", padding: "12px 14px", minHeight: 44, borderRadius: 8, border: `1px solid ${errors[name] ? "#e0a84a" : "rgba(255,255,255,.2)"}`, background: "rgba(255,255,255,.04)", color: "inherit", font: "inherit" }}
        {...props} />
      {errors[name] && <p id={`${idPrefix}-${name}-err`} role="alert" style={{ margin: "6px 0 0", fontSize: 14 }}>{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate data-analytics="free-audit-form" className="pe-card pe-card--pad" style={{ display: "grid", gap: 14 }}>
      {field("url", "Store or website address", { type: "text", inputMode: "url", autoComplete: "url", placeholder: "yourstore.com.au" })}
      {field("name", "Your name", { type: "text", autoComplete: "name" })}
      {field("email", "Email", { type: "email", autoComplete: "email" })}
      <div>
        <label htmlFor={`${idPrefix}-businessType`} style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Business type</label>
        <select id={`${idPrefix}-businessType`} name="businessType" required defaultValue="" aria-invalid={!!errors.businessType}
          style={{ width: "100%", padding: "12px 14px", minHeight: 44, borderRadius: 8, border: `1px solid ${errors.businessType ? "#e0a84a" : "rgba(255,255,255,.2)"}`, background: "rgba(255,255,255,.04)", color: "inherit", font: "inherit" }}>
          <option value="" disabled>Choose one</option>
          {BUSINESS_TYPES.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
        </select>
        {errors.businessType && <p role="alert" style={{ margin: "6px 0 0", fontSize: 14 }}>{errors.businessType}</p>}
      </div>
      <div>
        <label htmlFor={`${idPrefix}-message`} style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Message (optional)</label>
        <textarea id={`${idPrefix}-message`} name="message" rows={3} maxLength={2000}
          style={{ width: "100%", padding: "12px 14px", borderRadius: 8, border: "1px solid rgba(255,255,255,.2)", background: "rgba(255,255,255,.04)", color: "inherit", font: "inherit" }} />
      </div>
      {/* Honeypot: hidden from people and screen readers, bots fill it. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor={`${idPrefix}-hp`}>Leave this field empty</label>
        <input id={`${idPrefix}-hp`} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, opacity: 0.85 }}>
        We&apos;ll use these details to run your free audit and reply by email. Privacy policy: <a href="/privacy">/privacy</a>
      </p>
      <button type="submit" disabled={status === "submitting"} data-analytics="free-audit-submit"
        style={{ minHeight: 48, padding: "14px 28px", borderRadius: 10, border: "1px solid var(--pe-gold, #c9a54b)", background: "var(--pe-gold-grad, #c9a54b)", color: "#1a1405", fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", cursor: "pointer" }}>
        {status === "submitting" ? "Sending..." : "Request my free audit"}
      </button>
      {status === "error" && (
        <p role="alert" style={{ margin: 0 }}>
          That did not send. <a href={mailto}>Email it to us instead</a> and we will pick it up from there.
        </p>
      )}
      <noscript><p>JavaScript is off. Email {FORM_CONFIG.to} with your website, name and business type.</p></noscript>
    </form>
  );
}
