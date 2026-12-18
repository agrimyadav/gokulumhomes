"use client";
import type Lenis from "lenis";

/** Shared handle to the smooth-scroll instance (null on touch / reduced motion). */
export const scroller: { lenis: Lenis | null } = { lenis: null };

export function scrollToTarget(target: string | HTMLElement | number, offset = 0) {
  if (scroller.lenis) {
    scroller.lenis.scrollTo(target, { offset, duration: 1.4 });
    return;
  }
  if (typeof target === "number") return window.scrollTo({ top: target, behavior: "smooth" });
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}
