import { CheckCircle2, RotateCcw, Eye, Circle, HelpCircle } from "lucide-react";
import type { ReactNode } from "react";
import s from "./ui.module.css";

// Same five states as ProofState in lib/owner.ts. Never add a sixth.
export type PillState = "PROVEN_FIXED" | "REGRESSED" | "MONITORING" | "OPEN" | "UNKNOWN";

export const PILL_TEXT: Record<PillState, string> = {
  PROVEN_FIXED: "PROVEN FIXED",
  REGRESSED: "FAULT RETURNED",
  MONITORING: "MONITORING",
  OPEN: "NOT FIXED YET",
  UNKNOWN: "COULD NOT BE READ",
};
export const PILL_LONG: Record<PillState, string> = {
  PROVEN_FIXED: "Proven fixed by re-scan",
  REGRESSED: "Fault returned",
  MONITORING: "Passing, watched",
  OPEN: "Not fixed yet",
  UNKNOWN: "Could not be read",
};
const CLS: Record<PillState, string> = { PROVEN_FIXED: s.pProven, REGRESSED: s.pReturned, MONITORING: s.pWatch, OPEN: s.pOpen, UNKNOWN: s.pUnknown };
const ICON: Record<PillState, ReactNode> = {
  PROVEN_FIXED: <CheckCircle2 aria-hidden="true" />,
  REGRESSED: <RotateCcw aria-hidden="true" />,
  MONITORING: <Eye aria-hidden="true" />,
  OPEN: <Circle aria-hidden="true" />,
  UNKNOWN: <HelpCircle aria-hidden="true" />,
};

export function StatePill({ state }: { state: PillState }) {
  return (
    <span className={`${s.pill} ${CLS[state]}`} title={PILL_LONG[state]} aria-label={PILL_LONG[state]}>
      {ICON[state]}
      <span aria-hidden="true">{PILL_TEXT[state]}</span>
    </span>
  );
}
