"use client";
/**
 * Theme controls:
 *  - <ModeToggle/>    quick light/dark switch (sun / moon) with an animated icon
 *  - <ThemePanel/>    popover with Light / Dark / System + six accent colour swatches
 * Choices persist in localStorage and are applied before paint by THEME_INIT_SCRIPT.
 */
import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Monitor, Palette, Check } from "lucide-react";
import { ACCENTS, DEFAULT_ACCENT, STORAGE_KEYS, type AccentId, type Mode } from "@/lib/theme";

function systemDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyMode(mode: Mode) {
  const d = document.documentElement;
  // Briefly enable colour transitions for a smooth theme fade
  d.classList.add("theme-anim");
  d.dataset.mode = mode;
  d.dataset.theme = mode === "dark" || (mode === "system" && systemDark()) ? "dark" : "light";
  localStorage.setItem(STORAGE_KEYS.mode, mode);
  window.setTimeout(() => d.classList.remove("theme-anim"), 450);
}

export function applyAccent(id: AccentId) {
  const d = document.documentElement;
  d.classList.add("theme-anim");
  d.dataset.accent = id;
  localStorage.setItem(STORAGE_KEYS.accent, id);
  window.setTimeout(() => d.classList.remove("theme-anim"), 450);
}

/** Reads current values after hydration (server render has no access to localStorage). */
function useThemeState() {
  const [mode, setMode] = useState<Mode>("system");
  const [accent, setAccent] = useState<AccentId>(DEFAULT_ACCENT);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const d = document.documentElement;
    setMode((d.dataset.mode as Mode) || "system");
    setAccent((d.dataset.accent as AccentId) || DEFAULT_ACCENT);
    setDark(d.dataset.theme === "dark");
    // Keep "system" in sync if the OS theme changes
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if ((d.dataset.mode || "system") === "system") {
        d.dataset.theme = mq.matches ? "dark" : "light";
        setDark(mq.matches);
      }
    };
    mq.addEventListener("change", onChange);
    // Sync between the header toggle and the panel
    const sync = () => { setMode(d.dataset.mode as Mode); setAccent(d.dataset.accent as AccentId); setDark(d.dataset.theme === "dark"); };
    window.addEventListener("sl-theme", sync);
    return () => { mq.removeEventListener("change", onChange); window.removeEventListener("sl-theme", sync); };
  }, []);
  const set = {
    mode: (m: Mode) => { applyMode(m); window.dispatchEvent(new Event("sl-theme")); },
    accent: (a: AccentId) => { applyAccent(a); window.dispatchEvent(new Event("sl-theme")); },
  };
  return { mode, accent, dark, set };
}

export function ModeToggle() {
  const { dark, set } = useThemeState();
  return (
    <button className="icon-btn mode-toggle" onClick={() => set.mode(dark ? "light" : "dark")} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"}>
      <span className="mode-icons" data-dark={dark}>
        <Sun size={19} className="i-sun" />
        <Moon size={19} className="i-moon" />
      </span>
    </button>
  );
}

export function ThemePanel() {
  const { mode, accent, set } = useThemeState();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const MODES: { id: Mode; label: string; Icon: typeof Sun }[] = [
    { id: "light", label: "Light", Icon: Sun },
    { id: "dark", label: "Dark", Icon: Moon },
    { id: "system", label: "Auto", Icon: Monitor },
  ];

  return (
    <div className={`theme-panel ${open ? "is-open" : ""}`} ref={ref}>
      <button className="icon-btn" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Customise theme colours" title="Theme colours">
        <Palette size={19} />
        <span className="accent-dot" />
      </button>
      <div className="theme-pop" role="dialog" aria-label="Theme settings">
        <p className="theme-label">Appearance</p>
        <div className="seg">
          {MODES.map(({ id, label, Icon }) => (
            <button key={id} className={mode === id ? "active" : ""} onClick={() => set.mode(id)} aria-pressed={mode === id}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
        <p className="theme-label">Theme colour</p>
        <div className="swatches">
          {ACCENTS.map((a) => (
            <button key={a.id} className={`swatch ${accent === a.id ? "active" : ""}`} style={{ background: a.swatch }} onClick={() => set.accent(a.id)} aria-label={a.label} aria-pressed={accent === a.id} title={a.label}>
              {accent === a.id && <Check size={16} strokeWidth={3} />}
            </button>
          ))}
        </div>
        <p className="theme-hint">Your choice is saved for your next visit.</p>
      </div>
    </div>
  );
}
