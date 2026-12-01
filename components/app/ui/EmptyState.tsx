import { Inbox } from "lucide-react";
import type { ReactNode } from "react";
import s from "./ui.module.css";

interface EmptyStateProps {
  title: string;
  body?: ReactNode;
  icon?: ReactNode;
  /** At most one button. */
  action?: ReactNode;
}

// Plain words about what is missing. Never sample rows. If the backend does not exist: "This view is not built yet."
export function EmptyState({ title, body, icon, action }: EmptyStateProps) {
  return (
    <div className={s.empty}>
      {icon ?? <Inbox className={s.emptyIcon} aria-hidden="true" />}
      <h3 className={s.emptyTitle}>{title}</h3>
      {body ? <p className={s.emptyBody}>{body}</p> : null}
      {action ? <div className={s.emptyAction}>{action}</div> : null}
    </div>
  );
}
