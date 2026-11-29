"use client";

// Day chips and time chips. Times show in the visitor's zone; Brisbane time sits beside each one when the zones differ.
import type { DaySlots } from "@/lib/booking";
import { BRISBANE_TZ } from "@/lib/booking";

export default function SlotPicker({ days, tz, day, slot, onDay, onSlot }: {
  days: DaySlots[]; tz: string; day: string | null; slot: string | null; onDay: (k: string) => void; onSlot: (iso: string) => void;
}) {
  const active = days.find((d) => d.key === day) ?? days[0];
  if (!active) return null;
  const differs = tz !== BRISBANE_TZ;
  return (
    <>
      <div role="group" aria-label="Day" className="g4-chips">
        {days.map((d) => (
          <button key={d.key} type="button" className="g4-chip" style={{ minHeight: 48 }} aria-pressed={d.key === active.key} onClick={() => onDay(d.key)}>{d.label}</button>
        ))}
      </div>
      <div role="group" aria-label={`Times on ${active.label}`} className="g4-times">
        {active.slots.map((s) => (
          <button key={s.iso} type="button" className="g4-chip" style={{ minHeight: 48 }} aria-pressed={slot === s.iso} aria-label={differs ? `${s.local}, Brisbane ${s.brisbane}` : `${s.brisbane} Brisbane time`} onClick={() => onSlot(s.iso)}>
            {differs ? s.local : s.brisbane}
            {differs && <small>Brisbane {s.brisbane}</small>}
          </button>
        ))}
      </div>
    </>
  );
}
