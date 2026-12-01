import type { ReactNode } from "react";
import s from "./ui.module.css";

interface ErrorStateProps {
  /** The plain reason from OWNER_ERRORS or PORTAL_ERRORS, never a raw code or stack. */
  message: ReactNode;
  title?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorState({ message, title = "We could not load this", onRetry, retryLabel = "Try again" }: ErrorStateProps) {
  return (
    <div className={s.err} role="alert">
      <h3 className={s.errTitle}>{title}</h3>
      <p className={s.errBody}>{message}</p>
      {onRetry ? <button type="button" className={s.errBtn} onClick={onRetry}>{retryLabel}</button> : null}
    </div>
  );
}
