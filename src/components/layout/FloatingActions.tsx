"use client";
/**
 * Floating actions (bottom-right):
 *  - Back-to-top button: colour sweeps clockwise from 12 o'clock like a clock hand
 *    as the page scrolls (25% scrolled = a quarter of the circle filled).
 *    Shows the percentage; turns into an up arrow on hover / at the bottom of the page.
 *  - WhatsApp button
 */
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUp } from "lucide-react";
import { whatsappLink } from "@/data/site";

export function FloatingActions() {
  const [progress, setProgress] = useState(0); // 0 → 1

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      ticking = false;
    };
    // rAF-throttled so it stays smooth on long pages
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const pct = Math.round(progress * 100);
  const visible = progress > 0.04;

  return (
    <div className="floating">
      <button
        className={`to-top ${visible ? "is-visible" : ""} ${pct >= 100 ? "is-done" : ""}`}
        style={{ "--p": progress } as CSSProperties}
        aria-label={`Back to top (${pct}% scrolled)`}
        title="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        {/* clockwise pie that sweeps out from the centre */}
        <span className="to-top-fill" aria-hidden="true" />
        <span className="to-top-pct" aria-hidden="true">{pct}<small>%</small></span>
        <ArrowUp size={20} className="to-top-arrow" aria-hidden="true" />
      </button>
      <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm0-21.6A11.8 11.8 0 0 0 1.9 18L.2 24l6.2-1.6A11.8 11.8 0 1 0 12 .2z" /></svg>
        <span className="wa-pulse" />
      </a>
    </div>
  );
}