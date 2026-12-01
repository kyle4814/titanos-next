import type { ReactNode } from "react";
import s from "./ui.module.css";

interface CardProps {
  children?: ReactNode;
  quiet?: boolean;
  /** Header slot: label left, one pill or action right. */
  label?: ReactNode;
  action?: ReactNode;
  /** A clickable card is a real link, never an onClick on a div. */
  href?: string;
  className?: string;
  id?: string;
}

export function Card({ children, quiet, label, action, href, className, id }: CardProps) {
  const cls = [quiet ? s.cardQuiet : s.card, className].filter(Boolean).join(" ");
  const head = label || action ? (
    <div className={s.cardHead}>
      <span className={s.cardLabel}>{label}</span>
      {action}
    </div>
  ) : null;
  if (href) return <a className={cls} href={href} id={id}>{head}{children}</a>;
  return <div className={cls} id={id}>{head}{children}</div>;
}
