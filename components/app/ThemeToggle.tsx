"use client";

// Light theme toggle (saas-09). Sets data-app-theme="light" on <html> and remembers the choice in localStorage.
// Dark stays the default. The attribute is removed when the app unmounts so the marketing site is never affected.
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { announce } from "./A11y";
import s from "./a11y.module.css";

export const THEME_KEY = "titanos-app-theme";
export type AppTheme = "dark" | "light";

function readStored(): AppTheme {
  try { return window.localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark"; } catch { return "dark"; }
}
function store(t: AppTheme) {
  try { window.localStorage.setItem(THEME_KEY, t); } catch { /* private window or blocked storage: the choice lasts for this visit only */ }
}
function apply(t: AppTheme) {
  if (t === "light") document.documentElement.setAttribute("data-app-theme", "light");
  else document.documentElement.removeAttribute("data-app-theme");
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<AppTheme>("dark");

  useEffect(() => {
    const t = readStored();
    setTheme(t);
    apply(t);
    return () => document.documentElement.removeAttribute("data-app-theme");
  }, []);

  const light = theme === "light";
  const flip = () => {
    const next: AppTheme = light ? "dark" : "light";
    setTheme(next);
    apply(next);
    store(next);
    announce(next === "light" ? "Light theme on" : "Dark theme on");
  };
  return (
    <button type="button" className={s.theme} onClick={flip} aria-pressed={light} aria-label="Light theme" title="Light theme (preview)">
      {light ? <Moon size={20} aria-hidden="true" /> : <Sun size={20} aria-hidden="true" />}
    </button>
  );
}
