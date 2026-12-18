"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Close } from "@/components/ui/Icons";
import { scroller } from "@/lib/scroll";

export type LightboxItem = { src: string; alt: string; width: number; height: number; caption?: string };

/**
 * Wraps the gallery. Any descendant with [data-lightbox-index] opens the
 * full-screen viewer at that photo. Arrow keys, swipe and Esc all work.
 */
export function LightboxGallery({ items, title, children }: { items: LightboxItem[]; title: string; children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const open = index != null;
  const go = useCallback((d: number) => setIndex((i) => (i == null ? i : (i + d + items.length) % items.length)), [items.length]);
  const close = useCallback(() => setIndex(null), []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      scroller.lenis?.stop();
    }
    if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const item = index != null ? items[index] : null;

  return (
    <>
      <div
        onClick={(e) => {
          const t = (e.target as HTMLElement).closest<HTMLElement>("[data-lightbox-index]");
          if (!t) return;
          opener.current = t;
          setIndex(Number(t.dataset.lightboxIndex));
        }}
      >
        {children}
      </div>

      <dialog
        ref={dialog}
        aria-label={`${title} photographs`}
        onClose={() => {
          setIndex(null);
          scroller.lenis?.start();
          opener.current?.focus();
        }}
        className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-espresso p-0 text-ivory backdrop:bg-espresso"
        data-lenis-prevent
      >
        {item && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between page-x py-4">
              <p className="label text-mist tabular-nums" aria-live="polite">
                {String(index! + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </p>
              <button type="button" onClick={close} className="-mr-3 grid size-12 place-items-center text-2xl" aria-label="Close photographs" autoFocus>
                <Close />
              </button>
            </div>

            <div
              className="relative flex-1 touch-pan-y select-none"
              onPointerDown={(e) => (touch.current = { x: e.clientX, y: e.clientY })}
              onPointerUp={(e) => {
                const s = touch.current;
                touch.current = null;
                if (!s) return;
                const dx = e.clientX - s.x;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
              }}
            >
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt}
                fill
                sizes="100vw"
                quality={85}
                className="animate-[lbfade_500ms_cubic-bezier(0.22,1,0.36,1)] object-contain px-4 sm:px-20"
                draggable={false}
              />
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-2 top-1/2 hidden size-14 -translate-y-1/2 place-items-center text-2xl sm:grid"
                aria-label="Previous photograph"
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-2 top-1/2 hidden size-14 -translate-y-1/2 place-items-center text-2xl sm:grid"
                aria-label="Next photograph"
              >
                <ArrowRight />
              </button>
            </div>

            <div className="flex min-h-16 items-center justify-between gap-4 page-x py-4">
              <p className="text-small text-mist">{item.caption ?? item.alt}</p>
              <div className="flex gap-2 sm:hidden">
                <button type="button" onClick={() => go(-1)} className="grid size-12 place-items-center border border-white/15 text-lg" aria-label="Previous photograph">
                  <ArrowLeft />
                </button>
                <button type="button" onClick={() => go(1)} className="grid size-12 place-items-center border border-white/15 text-lg" aria-label="Next photograph">
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
