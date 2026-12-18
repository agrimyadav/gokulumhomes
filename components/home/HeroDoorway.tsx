"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { LoopVideo } from "@/components/ui/LoopVideo";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";

/**
 * "The doorway". Desktop: the portrait video sits in a tall frame beside the
 * headline; scrolling opens the frame to fill the screen (crossfading to a
 * full-resolution still, so portrait video is never blown up), then the next
 * section slides over. Mobile: the portrait video is simply full screen.
 */
export function HeroDoorway({ project, still: stillImage }: { project: Project; still: ReactNode }) {
  const track = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const still = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const video = project.video!;

  useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const b = box.current!;
      t.classList.add("is-scrub");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: t,
          start: "top top",
          end: () => `+=${window.innerHeight * 0.9}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (st) => {
            if (st.progress > 0.55) t.setAttribute("data-header-dark", "");
            else t.removeAttribute("data-header-dark");
          },
        },
      });
      tl.to(b, { left: 0, top: 0, width: () => window.innerWidth, height: () => window.innerHeight, duration: 1 }, 0)
        .to(copy.current, { opacity: 0, y: -60, duration: 0.45 }, 0)
        .to(frame.current, { opacity: 0, duration: 0.3 }, 0.05)
        .to(still.current, { opacity: 1, duration: 0.35 }, 0.45);
      return () => {
        t.classList.remove("is-scrub");
        t.removeAttribute("data-header-dark");
        gsap.set([b, copy.current, frame.current, still.current], { clearProps: "all" });
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={track}
      aria-labelledby="hero-title"
      className="hero-track relative h-svh bg-espresso lg:h-[310vh] lg:bg-ivory"
      data-header-dark-mobile
    >
      <div className="sticky top-0 h-svh overflow-hidden lg:h-screen">
        {/* Media box: full screen on mobile, a doorway on desktop. */}
        <div
          ref={box}
          className="absolute inset-0 lg:inset-auto lg:left-[calc(62%-20.5vh)] lg:top-[12vh] lg:h-[76vh] lg:w-[42.75vh]"
        >
          <LoopVideo
            src={video.src}
            poster={video.poster}
            eager
            sizes="(min-width: 1024px) 440px, 100vw"
            label={`Walking through ${project.name}`}
          />
          <div ref={still} className="absolute inset-0 hidden opacity-0 lg:block" aria-hidden>
            {stillImage}
          </div>
          <div className="absolute inset-0 scrim-b lg:hidden" />
          <div ref={frame} aria-hidden className="pointer-events-none absolute -inset-3 hidden border hairline lg:block" />
        </div>

        {/* Copy */}
        <div
          ref={copy}
          className="relative z-10 flex h-full flex-col justify-end page-x pb-24 text-ivory on-dark lg:justify-center lg:pb-0 lg:text-espresso lg:[&_.on-dark]:text-espresso"
        >
          <div className="lg:w-[44%]">
            <p className="label text-ivory/85 lg:text-taupe-ink">{project.area} · {project.city}</p>
            <h1 id="hero-title" className="mt-5 font-display text-[clamp(3.25rem,1.4rem+6.2vw,8rem)] leading-[0.92] tracking-[-0.02em]">
              <span className="block">Homes,</span>
              <span className="block">quietly</span>
              <span className="block">
                <em>extraordinary.</em>
              </span>
            </h1>
            <p className="mt-8 max-w-sm text-lead text-ivory/85 lg:text-taupe-ink">
              Few homes. Each one finished to the last detail.
            </p>
          </div>
          <div className="absolute bottom-8 right-[var(--spacing-gutter)] hidden items-center gap-4 lg:flex" aria-hidden>
            <span className="label text-taupe-ink">Scroll</span>
            <span className="relative block h-12 w-px overflow-hidden bg-taupe/30">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.4s_cubic-bezier(0.22,1,0.36,1)_infinite] bg-espresso" />
            </span>
          </div>
          <div className="mt-10 flex items-center gap-3 lg:hidden" aria-hidden>
            <span className="relative block h-10 w-px overflow-hidden bg-ivory/30">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.4s_cubic-bezier(0.22,1,0.36,1)_infinite] bg-ivory" />
            </span>
            <span className="label text-ivory/85">Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
}
