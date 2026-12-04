"use client";
import { useEffect } from "react";

export type JumpItem = { id: string; label: string; count: number };

function openSection(id: string, scroll: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  if (el instanceof HTMLDetailsElement) el.open = true;
  if (scroll) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Sticky category jump menu for /shop. Without JavaScript the links still scroll to each section. */
export default function ShopJump({ items }: { items: JumpItem[] }) {
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h) openSection(h, false);
  }, []);
  const all = (open: boolean) => document.querySelectorAll<HTMLDetailsElement>("details.shop-sec").forEach((d) => { d.open = open; });
  return (
    <nav className="shop-jump" aria-label="Shop sections">
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <a href={"#" + i.id} onClick={() => openSection(i.id, false)}>{i.label} <span>{i.count}</span></a>
          </li>
        ))}
      </ul>
      <div className="shop-jump__all">
        <button type="button" onClick={() => all(true)}>Open all</button>
        <button type="button" onClick={() => all(false)}>Close all</button>
      </div>
    </nav>
  );
}
