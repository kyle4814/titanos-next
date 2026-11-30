"use client";
// Floating help button for the portal shell. Opens the existing code-only concierge (components/Concierge.tsx) in a sheet.
// Zero model calls and zero network beyond the static /concierge/shelves.json the concierge already lazy-loads.
// Mounted by the app shell: <ConciergeButton /> (seat defaults to "owner", the logged-in owner's own shelves get the boost).
import { useEffect, useRef, useState } from "react";
import Concierge from "@/components/Concierge";
import type { Seat } from "@/lib/concierge/types";
import s from "./ConciergeButton.module.css";

export default function ConciergeButton({ seat = "owner" }: { seat?: Seat }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button ref={btnRef} type="button" className={s.fab} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
        <span aria-hidden="true" className={s.q}>?</span>
        <span className={s.lbl}>Help</span>
      </button>
      {open && (
        <div className={s.scrim} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className={s.sheet} role="dialog" aria-modal="true" aria-label="Help">
            <div className={s.head}>
              <h2 className={s.title}>Help</h2>
              <button ref={closeRef} type="button" className={s.close} aria-label="Close help" onClick={() => { setOpen(false); btnRef.current?.focus(); }}>Close</button>
            </div>
            <Concierge seat={seat} />
          </div>
        </div>
      )}
    </>
  );
}
