"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";

type T = { quote: string; name: string; place: string };

/** One large quote at a time, crossfading. 8s per quote; pauses on hover/focus. */
export function Testimonials({ items }: { items: readonly T[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(true);
  const root = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const go = useCallback((d: number) => setI((v) => (v + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    if (paused || reduce || !inView) return;
    const t = window.setTimeout(() => go(1), 8000);
    return () => window.clearTimeout(t);
  }, [i, paused, reduce, inView, go]);

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-labelledby="words-title"
      className="relative z-10 bg-stone"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto max-w-page page-x py-section">
        <div className="flex items-baseline justify-between">
          <h2 id="words-title" className="label text-taupe-ink">
            Words from residents
          </h2>
          <p className="label text-taupe-ink tabular-nums" aria-hidden>
            0{i + 1} / 0{items.length}
          </p>
        </div>

        <div className="relative mt-12 grid lg:mt-16">
          {items.map((t, k) => (
            <figure
              key={t.name}
              className="col-start-1 row-start-1 transition-opacity duration-1000 ease-gk"
              style={{ opacity: k === i ? 1 : 0, visibility: k === i ? "visible" : "hidden" }}
              aria-hidden={k !== i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${k + 1} of ${items.length}`}
            >
              <span aria-hidden className="block font-display text-[5rem] leading-[0.6] text-amber-deep lg:text-[7rem]">
                &ldquo;
              </span>
              <blockquote className="mt-4 max-w-[34ch] font-display text-[clamp(1.625rem,1.05rem+2.1vw,3.25rem)] leading-[1.14] tracking-[-0.005em]">
                <p>{t.quote}</p>
              </blockquote>
              <figcaption className="mt-10 flex flex-wrap items-baseline gap-x-4">
                <span className="text-lead">{t.name}</span>
                <span className="label text-taupe-ink">{t.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 flex items-center gap-6 border-t hairline pt-6">
          <button type="button" onClick={() => go(-1)} className="grid size-12 place-items-center border hairline text-lg transition-colors hover:bg-espresso hover:text-ivory" aria-label="Previous testimonial">
            <ArrowLeft />
          </button>
          <button type="button" onClick={() => go(1)} className="grid size-12 place-items-center border hairline text-lg transition-colors hover:bg-espresso hover:text-ivory" aria-label="Next testimonial">
            <ArrowRight />
          </button>
          <div className="ml-2 flex items-center">
            {items.map((t, k) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setI(k)}
                className="grid size-11 place-items-center"
                aria-label={`Show testimonial ${k + 1}: ${t.name}`}
                aria-current={k === i}
              >
                <span className={`block h-px transition-all duration-500 ease-gk ${k === i ? "w-8 bg-espresso" : "w-4 bg-taupe"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
