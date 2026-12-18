"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap } from "@/lib/gsap";

/**
 * A horizontal strip. By default it is a native, swipeable scroll-snap row.
 * On desktop (with motion allowed) the section pins and the row moves with
 * vertical scroll, finishing within ~1.3 viewport heights.
 */
export function HorizontalTrack({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const w = wrap.current!;
      const r = row.current!;
      w.classList.add("is-pinned");
      const distance = () => Math.max(0, r.scrollWidth - window.innerWidth);
      const tween = gsap.to(r, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: w,
          start: "top top",
          end: () => `+=${Math.min(distance(), window.innerHeight * 1.3)}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(r, { clearProps: "transform" });
        w.classList.remove("is-pinned");
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={wrap} className="group/track overflow-hidden lg:flex lg:h-screen lg:items-center">
      <div
        ref={row}
        className="no-scrollbar flex snap-x snap-mandatory items-end gap-5 overflow-x-auto page-x py-section sm:gap-8 lg:snap-none lg:gap-10 lg:py-0 lg:[.is-pinned_&]:overflow-visible"
        style={{ scrollPaddingInline: "var(--spacing-gutter)" }}
        tabIndex={0}
        role="group"
        aria-label="Interior photographs, scroll sideways"
      >
        {heading}
        {children}
        <span aria-hidden className="block w-px shrink-0" />
      </div>
    </div>
  );
}
