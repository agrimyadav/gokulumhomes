"use client";

import { useEffect, useRef, useState } from "react";
import { isFinePointer, prefersReducedMotion } from "@/lib/gsap";

/**
 * Desktop only: a small amber dot that follows the pointer and grows into a
 * "View" circle over anything marked [data-cursor="view"]. The system cursor
 * stays visible everywhere, so nothing depends on this.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    setEnabled(isFinePointer() && !prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current!;
    let x = -100, y = -100, cx = x, cy = y, raf = 0, visible = false;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        cx = x;
        cy = y;
        el.style.opacity = "1";
      }
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(t ? t.dataset.cursor || "View" : null);
    };
    const leave = () => {
      visible = false;
      el.style.opacity = "0";
    };
    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  const big = label != null;

  return (
    <div ref={ref} aria-hidden className="gk-cursor pointer-events-none fixed left-0 top-0 z-[90] opacity-0 transition-opacity duration-300">
      <div
        className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-amber text-ivory backdrop-blur-[6px] transition-[width,height,background-color] duration-500 ease-gk"
        style={{
          width: big ? 92 : 8,
          height: big ? 92 : 8,
          backgroundColor: big ? "rgb(30 27 24 / 0.35)" : "var(--color-amber)",
        }}
      >
        <span
          className="label transition-opacity duration-300"
          style={{ opacity: big ? 1 : 0 }}
        >
          {label ?? ""}
        </span>
      </div>
    </div>
  );
}
