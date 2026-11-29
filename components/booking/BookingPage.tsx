"use client";

// /book: loads open slots from the booking API, lets the visitor pick one, then shows the form and the confirmation.
// If the API is down the page says so and gives a phone number and an email, so a visitor is never stuck.
import { useCallback, useEffect, useMemo, useState } from "react";
import "@/components/g4/g4.css";
import { API_BASE, BOOKING_EMAIL, BOOKING_PHONE, BOOKING_PHONE_TEL, BRISBANE_TZ, DAYS_AHEAD, groupWire, isoDay, slotsUrl, visitorTimeZone, type BookingOk } from "@/lib/booking";
import SlotPicker from "./SlotPicker";
import BookingForm from "./BookingForm";
import Confirmation from "./Confirmation";

type Load = { state: "loading" } | { state: "ready"; wire: unknown } | { state: "error" };

export default function BookingPage() {
  const [load, setLoad] = useState<Load>({ state: "loading" });
  const [tz, setTz] = useState(BRISBANE_TZ);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState<BookingOk | null>(null);

  const fetchSlots = useCallback(async () => {
    try {
      const r = await fetch(slotsUrl(isoDay(new Date()), DAYS_AHEAD), { headers: { accept: "application/json" } });
      if (!r.ok) throw new Error("slots_" + r.status);
      const j = (await r.json()) as { slots?: unknown };
      setLoad({ state: "ready", wire: j.slots });
    } catch { setLoad({ state: "error" }); }
  }, []);
  useEffect(() => { setTz(visitorTimeZone()); void fetchSlots(); }, [fetchSlots]);

  const days = useMemo(() => (load.state === "ready" ? groupWire(load.wire, tz) : []), [load, tz]);
  const slotLabel = useMemo(() => {
    if (!slot) return undefined;
    const f = (z: string) => new Intl.DateTimeFormat("en-AU", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", hour12: true, timeZone: z }).format(new Date(slot));
    return tz !== BRISBANE_TZ ? `${f(tz)} your time (${f(BRISBANE_TZ)} Brisbane time)` : `${f(BRISBANE_TZ)} Brisbane time`;
  }, [slot, tz]);
  const phone = <a href={BOOKING_PHONE_TEL}>{BOOKING_PHONE}</a>;
  const email = <a href={`mailto:${BOOKING_EMAIL}`}>{BOOKING_EMAIL}</a>;

  if (booked) {
    return <div className="g4"><div className="g4-book"><Confirmation booking={booked} onCancelled={() => { setBooked(null); setSlot(null); void fetchSlots(); }} /></div></div>;
  }
  return (
    <div className="g4"><div className="g4-book" data-api={API_BASE}>
      <h2>1. Pick a time</h2>
      <p className="pe-muted" style={{ fontSize: "var(--pe-fs-sm)", lineHeight: 1.6, margin: "0 0 16px" }}>
        30 minutes. Kyle takes calls from 4pm to 10pm Monday to Friday and 6pm to 10pm Saturday and Sunday, Brisbane time.
        {tz !== BRISBANE_TZ ? ` Times show in your time zone (${tz.replace(/_/g, " ")}) with Brisbane time beside each one.` : ""}
      </p>
      <div aria-live="polite">
        {load.state === "loading" && <p className="pe-muted">Loading times...</p>}
        {load.state === "error" && (
          <p className="pe-card pe-card--pad" style={{ lineHeight: 1.7 }}>
            The booking times did not load just now. You can still reach Kyle directly: call {phone} or email {email}.
          </p>
        )}
        {load.state === "ready" && days.length === 0 && (
          <p className="pe-card pe-card--pad" style={{ lineHeight: 1.7 }}>No times are open right now. Call {phone} or email {email} and Kyle will find one.</p>
        )}
      </div>
      <SlotPicker days={days} tz={tz} day={day} slot={slot} onDay={(k) => { setDay(k); setSlot(null); }} onSlot={setSlot} />

      <h2>2. Your details</h2>
      <BookingForm slot={slot} slotLabel={slotLabel} disabled={load.state !== "ready" || days.length === 0} onBooked={setBooked} onSlotGone={() => { setSlot(null); void fetchSlots(); }} />
    </div></div>
  );
}
