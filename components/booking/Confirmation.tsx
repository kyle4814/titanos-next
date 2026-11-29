"use client";

// Shown in place of the form once a booking is made. Offers the .ics invite and a one-tap cancel using the token from the booking response.
import { useEffect, useRef, useState } from "react";
import { BOOKING_EMAIL, BOOKING_PHONE, BOOKING_PHONE_TEL, BRISBANE_TZ, postCancel, resolveIcsUrl, visitorTimeZone, type BookingOk } from "@/lib/booking";

const when = (iso: string, tz: string) => new Intl.DateTimeFormat("en-AU", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", hour12: true, timeZone: tz, timeZoneName: "short" }).format(new Date(iso));

export default function Confirmation({ booking, onCancelled }: { booking: BookingOk; onCancelled: () => void }) {
  const [state, setState] = useState<"idle" | "confirm" | "busy" | "failed">("idle");
  const head = useRef<HTMLParagraphElement>(null);
  useEffect(() => { head.current?.focus(); head.current?.scrollIntoView({ block: "center" }); }, []);
  const tz = visitorTimeZone();
  const ics = resolveIcsUrl(booking.ics_url);
  async function cancel() {
    setState("busy");
    if (await postCancel(booking.booking_id, booking.cancel_token)) onCancelled(); else setState("failed");
  }
  return (
    <div className="pe-card pe-card--gold pe-card--pad g4-confirm" aria-live="polite">
      <p className="g4-big" tabIndex={-1} ref={head} style={{ outline: "none" }}>You are booked in.</p>
      <p style={{ margin: "0 0 4px" }}><strong>{when(booking.start_iso, tz)}</strong>{tz !== BRISBANE_TZ ? " (your time)" : ""}</p>
      {tz !== BRISBANE_TZ && <p className="g4-mute" style={{ margin: "0 0 14px" }}>{when(booking.start_iso, BRISBANE_TZ)} (Brisbane time)</p>}
      <p style={{ margin: "14px 0 18px" }}>Kyle will call you at that time. He looks at your website first, so the call goes on your business and not on introductions.</p>
      {ics && <a href={ics} download="call-with-kyle.ics" className="pe-btn pe-btn--dark" style={{ minHeight: 48 }}>Add to calendar (.ics)</a>}
      <p className="g4-mute" style={{ margin: "18px 0 0", fontSize: "var(--pe-fs-sm)" }}>
        Need another time?{" "}
        {state === "confirm" ? (
          <>
            <button type="button" onClick={cancel} className="g4-linkbtn">Yes, cancel it</button>{" "}
            <button type="button" onClick={() => setState("idle")} className="g4-linkbtn">Keep it</button>
          </>
        ) : (
          <button type="button" onClick={() => setState("confirm")} disabled={state === "busy"} className="g4-linkbtn">{state === "busy" ? "Cancelling..." : "Cancel this booking"}</button>
        )}
        {state === "failed" && <> It did not go through, so please call <a href={BOOKING_PHONE_TEL}>{BOOKING_PHONE}</a> or email <a href={`mailto:${BOOKING_EMAIL}`}>{BOOKING_EMAIL}</a>.</>}
      </p>
    </div>
  );
}
