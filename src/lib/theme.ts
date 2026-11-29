/**
 * Theme options shared by the no-flash init script (layout.tsx) and the ThemeControls UI.
 * Palettes themselves are defined in globals.css under [data-accent="…"].
 */
export const ACCENTS = [
  { id: "violet", label: "Violet", swatch: "linear-gradient(135deg,#6d4aff,#b06bff)" },
  { id: "blue", label: "Ocean", swatch: "linear-gradient(135deg,#2563eb,#38bdf8)" },
  { id: "emerald", label: "Emerald", swatch: "linear-gradient(135deg,#059669,#34d399)" },
  { id: "orange", label: "Sunset", swatch: "linear-gradient(135deg,#ea580c,#fbbf24)" },
  { id: "rose", label: "Rose", swatch: "linear-gradient(135deg,#e11d48,#fb7185)" },
  { id: "cyan", label: "Aqua", swatch: "linear-gradient(135deg,#0891b2,#22d3ee)" },
] as const;

export type AccentId = (typeof ACCENTS)[number]["id"];
export type Mode = "light" | "dark" | "system";

export const DEFAULT_ACCENT: AccentId = "violet";
export const STORAGE_KEYS = { mode: "sl-mode", accent: "sl-accent" } as const;

/**
 * Runs in <head> before first paint so there's no flash of the wrong theme.
 * Kept as a plain string (no imports) because it is inlined.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement;d.classList.add('js');
var m=localStorage.getItem('${STORAGE_KEYS.mode}')||'system';
var a=localStorage.getItem('${STORAGE_KEYS.accent}')||'${DEFAULT_ACCENT}';
var dark=m==='dark'||(m==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);
d.dataset.theme=dark?'dark':'light';d.dataset.mode=m;d.dataset.accent=a;}catch(e){}})();`;
