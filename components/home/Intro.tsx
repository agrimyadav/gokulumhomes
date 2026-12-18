"use client";

import { useEffect, useRef } from "react";

/**
 * Once per session: "Gokulum Homes / Since 1990" on espresso, then the screen parts
 * like a pair of sheer curtains. ≤2.2s, skipped by any scroll, click or key.
 * Only shown when the boot script added `html.intro` (never under reduced
 * motion, never on repeat visits).
 */
export function Intro() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro")) return;
    const el = ref.current!;
    const panels = el.querySelectorAll<HTMLElement>("[data-panel]");
    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    const since = el.querySelectorAll<HTMLElement>("[data-since]");
    let done = false;
    const timers: number[] = [];

    const finish = () => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem("gk-intro", "1");
      } catch {}
      root.classList.remove("intro");
      el.remove();
    };

    const part = (fast: boolean) => {
      const ms = fast ? 520 : 800;
      words.forEach((w) => {
        w.style.transition = `opacity ${ms * 0.6}ms ease`;
        w.style.opacity = "0";
      });
      since.forEach((s) => {
        s.style.transition = `opacity ${ms * 0.6}ms ease`;
        s.style.opacity = "0";
      });
      panels.forEach((p, i) => {
        p.style.transition = `transform ${ms}ms cubic-bezier(0.22, 1, 0.36, 1)`;
        p.style.transform = `translate3d(${i === 0 ? "-101%" : "101%"}, 0, 0)`;
      });
      timers.push(window.setTimeout(finish, ms));
    };

    // choreography
    requestAnimationFrame(() => {
      words.forEach((w) => {
        w.style.transition = "opacity 700ms ease, transform 900ms cubic-bezier(0.22, 1, 0.36, 1)";
        w.style.opacity = "1";
        w.style.transform = "none";
      });
    });
    timers.push(window.setTimeout(() => since.forEach((s) => ((s.style.transition = "opacity 600ms ease"), (s.style.opacity = "1"))), 450));
    timers.push(window.setTimeout(() => part(false), 1350));

    const skip = () => {
      timers.forEach(clearTimeout);
      timers.length = 0;
      part(true);
      off();
    };
    const evs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    const off = () => evs.forEach((e) => window.removeEventListener(e, skip));
    evs.forEach((e) => window.addEventListener(e, skip, { passive: true, once: true }));

    return () => {
      timers.forEach(clearTimeout);
      off();
    };
  }, []);

  const Mark = () => (
    <div className="absolute inset-y-0 left-0 grid w-screen place-items-center text-ivory">
      <div className="text-center">
        <p data-word className="font-display text-display opacity-0" style={{ transform: "translateY(0.25em)" }}>
          Gokulum Homes
        </p>
        <p data-since className="label mt-6 text-mist opacity-0">
          Since 1990
        </p>
      </div>
    </div>
  );

  return (
    <div ref={ref} className="intro-overlay fixed inset-0 z-[100]" aria-hidden>
      <div data-panel className="absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-espresso">
        <Mark />
      </div>
      <div data-panel className="absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-espresso">
        <div className="absolute inset-y-0 right-0 w-screen">
          <Mark />
        </div>
      </div>
    </div>
  );
}
