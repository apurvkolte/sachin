"use client";
/**
 * Site-wide lightweight effects (one client component, ~1 KB):
 *  - Scroll reveal: elements with .reveal / .reveal-left / .reveal-right / .reveal-zoom animate in (IntersectionObserver), re-scanned on route change
 *  - Spotlight: cards with .spot get a glow that follows the mouse (sets --mx / --my)
 * All effects respect prefers-reduced-motion via CSS.
 */
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function Effects() {
  const pathname = usePathname();

  // Reveal on scroll
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(
      ".reveal:not(.in), .reveal-left:not(.in), .reveal-right:not(.in), .reveal-zoom:not(.in)"
    );
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Spotlight (global listener, set up once). Scroll progress now lives in FloatingActions.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest?.(".spot") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
