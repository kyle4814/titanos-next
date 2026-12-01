"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";

export type DirItem = { slug: string; name: string; group: string; status: string; statusLabel: string; summary: string; region: string; href: string };

const STATUS_ORDER = ["LIVE", "VIA_WEBHOOK", "VIA_API", "VIA_ZAPIER", "VIA_MAKE", "VIA_N8N", "VIA_MCP", "PLANNED"];

export default function Directory({ items, groups, statusLabels }: { items: DirItem[]; groups: string[]; statusLabels: Record<string, string> }) {
  const uid = useId();
  const [q, setQ] = useState("");
  const [group, setGroup] = useState("");
  const [status, setStatus] = useState("");

  const groupCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const i of items) m.set(i.group, (m.get(i.group) ?? 0) + 1);
    return m;
  }, [items]);
  const statusCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const i of items) m.set(i.status, (m.get(i.status) ?? 0) + 1);
    return m;
  }, [items]);

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items.filter((i) => (!group || i.group === group) && (!status || i.status === status) && (!t || `${i.name} ${i.group} ${i.summary} ${i.region}`.toLowerCase().includes(t)));
  }, [items, q, group, status]);

  return (
    <div className="ig-dir">
      <div className="ig-dir-controls">
        <div className="ig-field">
          <label htmlFor={`${uid}-q`}>Search {items.length} tools</label>
          <input id={`${uid}-q`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="For example Slack, Jira, Splunk, Xero" autoComplete="off" />
        </div>
        <div className="ig-field">
          <label htmlFor={`${uid}-s`}>Status</label>
          <select id={`${uid}-s`} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses ({items.length})</option>
            {STATUS_ORDER.filter((s) => statusCounts.get(s)).map((s) => (
              <option key={s} value={s}>{statusLabels[s]} ({statusCounts.get(s)})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="ig-chips" role="group" aria-label="Filter by category">
        <button type="button" className="ig-chip" aria-pressed={group === ""} onClick={() => setGroup("")}>All ({items.length})</button>
        {groups.map((g) => (
          <button key={g} type="button" className="ig-chip" aria-pressed={group === g} onClick={() => setGroup(group === g ? "" : g)}>
            {g} ({groupCounts.get(g) ?? 0})
          </button>
        ))}
      </div>

      <p className="ig-meta" role="status" aria-live="polite">
        Showing {shown.length} of {items.length}.
      </p>

      {shown.length === 0 ? (
        <p>Nothing matches. If the tool can send or receive a webhook, or call an API, it can still connect: use the request form below.</p>
      ) : (
        <ul className="ig-dir-list">
          {shown.map((i) => (
            <li key={i.slug} className="pe-card ig-dir-card">
              <div className="ig-dir-top">
                <Link href={i.href} className="ig-dir-name">{i.name}</Link>
                <span className={`ig-badge ig-badge--${i.status === "LIVE" ? "live" : i.status === "PLANNED" ? "planned" : "via"}`}>{i.statusLabel}</span>
              </div>
              <p className="ig-dir-sum">{i.summary}</p>
              <p className="ig-dir-meta">{i.group} &middot; {i.region}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
