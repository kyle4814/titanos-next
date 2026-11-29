"use client";

// The details form. Honeypot is invisible to people and the keyboard; bots fill it and the server drops them.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { postBooking, type BookingOk } from "@/lib/booking";

export default function BookingForm({ slot, slotLabel, disabled, onBooked, onSlotGone }: {
  slot: string | null; slotLabel?: string; disabled: boolean; onBooked: (b: BookingOk) => void; onSlotGone: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const errRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (err) errRef.current?.focus(); }, [err]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    if (!slot) { setErr("Please pick a time in step 1 first."); return; }
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? "").trim();
    setBusy(true); setErr(null);
    const res = await postBooking({
      name: s("name"), email: s("email"), phone: s("phone"), business: s("business"), topic: s("topic"),
      start_iso: slot, website: s("website"), consent: f.get("consent") === "on",
    });
    setBusy(false);
    if (res.kind === "ok") { onBooked(res.booking); return; }
    setErr(res.message);
    if (res.reloadSlots) onSlotGone();
  }

  return (
    <form onSubmit={submit} className="g4-form pe-card pe-card--pad" aria-describedby="bk-chosen">
      <p id="bk-chosen" className="g4-chosen" aria-live="polite">{slot && slotLabel ? <>Your time: <strong>{slotLabel}</strong></> : "No time picked yet. Choose one in step 1."}</p>
      <div className="pe-field"><label htmlFor="bk-name">Your name</label><input id="bk-name" name="name" type="text" autoComplete="name" required maxLength={100} style={{ minHeight: 44, fontSize: 16 }} /></div>
      <div className="pe-field"><label htmlFor="bk-business">Your business (optional)</label><input id="bk-business" name="business" type="text" autoComplete="organization" maxLength={120} style={{ minHeight: 44, fontSize: 16 }} /></div>
      <div className="pe-field"><label htmlFor="bk-email">Email</label><input id="bk-email" name="email" type="email" autoComplete="email" required maxLength={254} style={{ minHeight: 44, fontSize: 16 }} /></div>
      <div className="pe-field"><label htmlFor="bk-phone">Phone (optional)</label><input id="bk-phone" name="phone" type="tel" autoComplete="tel" maxLength={24} style={{ minHeight: 44, fontSize: 16 }} /></div>
      <div className="pe-field"><label htmlFor="bk-topic">What would you like to talk about?</label><textarea id="bk-topic" name="topic" required maxLength={1000} rows={4} style={{ resize: "vertical", fontSize: 16 }} /></div>
      <div aria-hidden="true" className="g4-hp">
        <label htmlFor="bk-website">Leave this empty</label>
        <input id="bk-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor="bk-consent" className="g4-fine" style={{ display: "flex", gap: 12, alignItems: "center", minHeight: 44, cursor: "pointer" }}>
        <input id="bk-consent" name="consent" type="checkbox" required style={{ width: 44, height: 44, flex: "none" }} />
        <span>We use your details only to run the call. No one is added to a list. See our <Link href="/privacy" style={{ display: "inline-flex", alignItems: "center", minHeight: 44 }}>privacy page</Link>.</span>
      </label>
      <div role="alert" tabIndex={-1} ref={errRef} className="g4-err">{err}</div>
      <button type="submit" className="pe-btn pe-btn--gold pe-btn--lg g4-submit" disabled={busy || disabled} aria-describedby={disabled ? "bk-off" : undefined}>{busy ? "Booking..." : "Book my call"}</button>
      {disabled && <p id="bk-off" className="g4-fine" style={{ margin: "8px 0 0" }}>Booking is off while no times are showing. Call or email Kyle using the details above.</p>}
    </form>
  );
}
