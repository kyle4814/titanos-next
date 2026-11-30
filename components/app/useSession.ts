"use client";
import { useSyncExternalStore } from "react";
import { PORTAL } from "@/lib/config";

/** Fired by the shell after sign out so every listener in this tab updates (the native "storage" event only fires in OTHER tabs). */
export const SESSION_EVENT = "titanos:session";

const read = (): boolean => { try { return !!window.localStorage.getItem(PORTAL.SESSION_KEY); } catch { return false; } };
const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  window.addEventListener(SESSION_EVENT, cb);
  return () => { window.removeEventListener("storage", cb); window.removeEventListener(SESSION_EVENT, cb); };
};
export const announceSessionChange = () => { try { window.dispatchEvent(new Event(SESSION_EVENT)); } catch { /* no window */ } };

/** True when this browser holds a portal session. Server render and first paint say false; the client corrects it after hydration. */
export const useSignedIn = (): boolean => useSyncExternalStore(subscribe, read, () => false);
