"use client";
/** Animated number counters that count up once when scrolled into view. */
import { useEffect, useRef, useState } from "react";

type Stat = { value: number; suffix: string; label: string };

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value); // render final value on the server (SEO + no-JS)
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1200;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3)))); // ease-out cubic
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <div className="stats reveal">
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <b><Counter value={s.value} suffix={s.suffix} /></b>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
