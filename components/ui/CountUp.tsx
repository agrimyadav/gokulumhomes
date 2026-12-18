"use client";

import { useEffect, useRef, useState } from "react";

/** Counts up once when seen. Renders the final number on the server. */
export function CountUp({ to, prefix = "", suffix = "", from = 0 }: { to: number; prefix?: string; suffix?: string; from?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current!;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already in view: no flicker
    setVal(from);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 4);
          setVal(Math.round(from + (to - from) * eased));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, from]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden>
        {prefix}
        {val}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {to}
        {suffix}
      </span>
    </span>
  );
}
