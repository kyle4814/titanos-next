"use client";
import s from "@/components/app/Notices.module.css";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { buildNotices } from "@/components/app/noticesModel";

const KEY = "tt_notices_seen_v1";
const read = (): string[] => { try { const v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(-200) : []; } catch { return []; } };
const write = (ids: string[]) => { try { localStorage.setItem(KEY, JSON.stringify(ids.slice(-200))); } catch { /* storage blocked: notices simply reappear */ } };
const stamp = (t: number) => new Date(t).toISOString().slice(0, 16).replace("T", " ") + " UTC";

// In-app notices from events already stored: fault returned, scan finished, report ready, payment received.
// Dismissing only hides a notice in this browser; it changes nothing on the account.
export default function Notices({ events, billing }: { events?: { at: number; kind: string; detail: string; check?: string }[]; billing?: { purchases?: { id?: string; productId?: string; paidAt?: number; amountCents?: number; status?: string }[] } | null }) {
  const [now, setNow] = useState(0);
  const [seen, setSeen] = useState<string[]>([]);
  useEffect(() => { setNow(Date.now()); setSeen(read()); }, []);
  const list = useMemo(() => (now ? buildNotices(events, billing, now).filter((n) => !seen.includes(n.id)) : []), [events, billing, now, seen]);
  if (!list.length) return null;
  const dismiss = (ids: string[]) => { const next = [...seen, ...ids]; setSeen(next); write(next); };
  return (
    <section aria-label="Notices">
      <div className={s.head}><h2 className={s.h}>Notices</h2><button type="button" className={s.x} onClick={() => dismiss(list.map((n) => n.id))}>Clear all</button></div>
      <ul className={s.wrap}>
        {list.map((n) => (
          <li key={n.id} className={`${s.item} ${s[n.kind]}`}>
            <div className={s.text}>
              <span className={s.title}>{n.title}</span>
              <p className={s.body}>{n.body}</p>
              <span className={s.when}>{stamp(n.at)}</span>
              {n.href && <Link className={s.link} href={n.href}>{n.kind === "payment" ? "See billing" : "Open"}</Link>}
            </div>
            <button type="button" className={s.x} aria-label={`Dismiss: ${n.title}`} onClick={() => dismiss([n.id])}>Dismiss</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
