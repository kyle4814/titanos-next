"use client";

// App accessibility layer (saas-09). Mounted once by app/app/layout.tsx beside the shell.
//  - Skip link to #main (first tab stop).
//  - Live region helper: announce("Saved") from any client component.
//  - Landmark repair: the root layout wraps every page in <main id="main">, and app pages render their own <main className="pp-main">,
//    so a page has two mains and #main lands before the app nav. While /app is mounted the id and the main role move to the inner main
//    (the outer one becomes role="presentation"); both are put back on unmount. AppShell and the pages are not edited.
//  - The nav's aria-current markers live in AppShell and are only audited (scripts/test_a11y_app.mjs), never changed here.
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import s from "./a11y.module.css";

type Politeness = "polite" | "assertive";
type Listener = (message: string, politeness: Politeness) => void;
const listeners = new Set<Listener>();

/** Announce a message to screen readers. polite waits for the user to pause, assertive interrupts. */
export function announce(message: string, politeness: Politeness = "polite") {
  const text = String(message ?? "").trim();
  if (!text) return;
  listeners.forEach((fn) => fn(text, politeness));
}

export default function A11y() {
  const pathname = usePathname();
  const [polite, setPolite] = useState("");
  const [assertive, setAssertive] = useState("");
  const first = useRef(true);

  useEffect(() => {
    const fn: Listener = (message, p) => {
      const set = p === "assertive" ? setAssertive : setPolite;
      // Clear first so an identical message is announced again.
      set("");
      window.setTimeout(() => set(message), 50);
    };
    listeners.add(fn);
    return () => { listeners.delete(fn); };
  }, []);

  // Landmark repair and focus target. Idempotent, so re-running on every DOM change is safe.
  useEffect(() => {
    const outer = document.getElementById("main");
    const restore: Array<() => void> = [];
    const sync = () => {
      const inner = document.querySelector<HTMLElement>(".ap-body main, .ap-auth__body main");
      if (!inner) return;
      if (outer && outer !== inner && outer.tagName === "MAIN") {
        if (outer.id === "main") outer.removeAttribute("id");
        if (outer.getAttribute("role") !== "presentation") outer.setAttribute("role", "presentation");
      }
      if (inner.id !== "main") inner.id = "main";
      if (inner.getAttribute("tabindex") !== "-1") inner.setAttribute("tabindex", "-1");
    };
    sync();
    if (outer) {
      restore.push(() => {
        outer.id = "main";
        outer.removeAttribute("role");
        document.querySelectorAll<HTMLElement>("main[tabindex=\"-1\"]").forEach((el) => { if (el.id === "main") { el.removeAttribute("id"); el.removeAttribute("tabindex"); } });
      });
    }
    const root = document.querySelector(".ap-body, .ap-auth__body");
    let mo: MutationObserver | null = null;
    if (root && typeof MutationObserver !== "undefined") { mo = new MutationObserver(sync); mo.observe(root, { childList: true, subtree: true }); }
    return () => { mo?.disconnect(); restore.forEach((r) => r()); };
  }, [pathname]);

  // After a client-side navigation, tell screen readers the new page title and move focus to the page region.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = window.setTimeout(() => {
      const h1 = document.querySelector("#main h1, main h1");
      const name = h1?.textContent?.trim();
      if (name) announce(name);
      const main = document.getElementById("main");
      if (main && main.getAttribute("tabindex") === "-1") main.focus({ preventScroll: true });
    }, 150);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return (
    <>
      <a href="#main" className={s.skip}>Skip to page content</a>
      <div className={s.live} role="status" aria-live="polite" aria-atomic="true">{polite}</div>
      <div className={s.live} role="alert" aria-live="assertive" aria-atomic="true">{assertive}</div>
    </>
  );
}
