"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import type { Project } from "@/content/projects";
import type { ReactNode } from "react";
import { TransitionLink } from "@/components/layout/PageTransition";

/** Initial "doorway" inset of the image, as clip-path insets (top right bottom left). */
const FRAME = { t: 12, r: 33, b: 12, l: 37 };
const inset = (k = 1) => `inset(${FRAME.t * k}% ${FRAME.r * k}% ${FRAME.b * k}% ${FRAME.l * k}%)`;

/**
 * Desktop-only chapter: pinned for ~0.85 viewport of scroll while the framed
 * image opens to full bleed. Two copies of the text sit in the same spot, one
 * espresso on ivory and one ivory inside the image, so the words change colour
 * exactly where the picture passes under them.
 */
export function PinnedChapter({ p, image, text, textLight }: { p: Project; image: ReactNode; text: ReactNode; textLight: ReactNode }) {
  const track = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const sticky = track.current!.firstElementChild as HTMLElement;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: track.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          onUpdate: (st) => {
            const dark = st.progress > 0.45 && st.progress < 1;
            if (dark) sticky.setAttribute("data-header-dark", "");
            else sticky.removeAttribute("data-header-dark");
          },
        },
      });
      tl.fromTo(media.current, { clipPath: inset(1) }, { clipPath: inset(0), duration: 0.8 }, 0)
        .fromTo(img.current, { scale: 1.12 }, { scale: 1, duration: 1 }, 0)
        .to(frame.current, { opacity: 0, duration: 0.2 }, 0)
        .fromTo(scrim.current, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.3);
      return () => sticky.removeAttribute("data-header-dark");
    });
    return () => mm.revert();
  }, []);

  return (
    <article ref={track} aria-labelledby={`ch-${p.slug}`} className="chapter-track relative hidden h-[185vh] lg:block">
      <div className="chapter-sticky sticky top-0 h-screen overflow-hidden">
        {/* Espresso text on ivory */}
        <div id={`ch-${p.slug}`} className="absolute bottom-[10vh] left-[var(--spacing-gutter)] w-[31%]">
          {text}
        </div>

        {/* Hairline doorway frame */}
        <div
          ref={frame}
          aria-hidden
          className="pointer-events-none absolute border hairline"
          style={{ top: `calc(${FRAME.t}% - 12px)`, right: `calc(${FRAME.r}% - 12px)`, bottom: `calc(${FRAME.b}% - 12px)`, left: `calc(${FRAME.l}% - 12px)` }}
        />

        {/* The image, clipped to the doorway, opening to full bleed */}
        <div ref={media} className="absolute inset-0" style={{ clipPath: inset(1) }}>
          <TransitionLink href={`/homes/${p.slug}`} className="absolute inset-0 block" data-cursor="View" tabIndex={-1} aria-hidden>
            <div ref={img} className="absolute inset-0 will-change-transform">
              {image}
            </div>
          </TransitionLink>
          <div ref={scrim} aria-hidden className="pointer-events-none absolute inset-0 opacity-0 scrim-b" />
          {/* Ivory twin of the text, revealed as the image passes under it */}
          <div aria-hidden className="on-dark pointer-events-none absolute bottom-[10vh] left-[var(--spacing-gutter)] w-[31%] text-ivory [&_a]:pointer-events-auto">
            {textLight}
          </div>
        </div>
      </div>
    </article>
  );
}
