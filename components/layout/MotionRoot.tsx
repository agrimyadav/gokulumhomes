"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { getGsap, isFinePointer, prefersReducedMotion } from "@/lib/gsap";
import { scroller } from "@/lib/scroll";

declare global {
  interface Window {
    __gkReady?: boolean;
  }
}

/**
 * Smooth scroll (desktop only), GSAP ticker, and the reveal observer that
 * adds `.is-in` to every [data-reveal] element as it enters the viewport.
 */
export function MotionRoot() {
  const pathname = usePathname();

  // Smooth scrolling: only with a mouse/trackpad and when motion is welcome.
  useEffect(() => {
    window.__gkReady = true;
    const { gsap, ScrollTrigger } = getGsap();
    if (prefersReducedMotion() || !isFinePointer()) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
      anchors: { offset: -72 },
      prevent: (node) => node.closest?.("[data-lenis-prevent], dialog") != null,
    });
    scroller.lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      scroller.lenis = null;
    };
  }, []);

  // Reveal observer, re-scanned on every route change and DOM change.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
    const scan = () =>
      document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    const { ScrollTrigger } = getGsap();
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => {
      io.disconnect();
      mo.disconnect();
      window.clearTimeout(t);
    };
  }, [pathname]);

  // New page: start at the top unless a hash asks otherwise.
  useEffect(() => {
    if (window.location.hash) return;
    if (scroller.lenis) scroller.lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
