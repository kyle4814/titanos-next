"use client";

import { useId, useState } from "react";
import { SITE } from "@/lib/config";

// No portal-api endpoint takes integration requests today, so this builds an email. Nothing is stored by the page.
export default function RequestForm() {
  const uid = useId();
  const [tool, setTool] = useState("");
  const [job, setJob] = useState("");
  const [from, setFrom] = useState("");
  const [err, setErr] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!tool.trim()) {
      setErr("Tell us which tool you want to connect.");
      return;
    }
    setErr("");
    const subject = `Integration request: ${tool.trim()}`;
    const body = `Tool: ${tool.trim()}\n\nWhat I want it to do:\n${job.trim() || "(not said)"}\n\nReply to: ${from.trim() || "(use the sending address)"}\n`;
    window.location.href = `mailto:${SITE.KYLE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="pe-card ig-req" onSubmit={submit} noValidate>
      <div className="ig-field">
        <label htmlFor={`${uid}-t`}>Tool you want to connect</label>
        <input id={`${uid}-t`} value={tool} onChange={(e) => setTool(e.target.value)} placeholder="Name of the tool" autoComplete="off" aria-describedby={err ? `${uid}-e` : undefined} />
      </div>
      <div className="ig-field">
        <label htmlFor={`${uid}-j`}>What should happen (optional)</label>
        <textarea id={`${uid}-j`} rows={3} value={job} onChange={(e) => setJob(e.target.value)} placeholder="For example: open a ticket when a finding comes back" />
      </div>
      <div className="ig-field">
        <label htmlFor={`${uid}-f`}>Your email (optional)</label>
        <input id={`${uid}-f`} type="email" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="email" />
      </div>
      {err ? <p id={`${uid}-e`} role="alert" className="ig-err">{err}</p> : null}
      <button type="submit" className="pe-btn pe-btn--gold">Email the request</button>
      <p className="ig-meta" style={{ marginTop: 12, marginBottom: 0 }}>This opens your email app with the message ready to send to {SITE.KYLE_EMAIL}. The page itself stores nothing.</p>
    </form>
  );
}
