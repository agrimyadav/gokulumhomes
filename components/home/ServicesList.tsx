"use client";

import { useState, type ReactNode } from "react";
import { Plus } from "@/components/ui/Icons";

/**
 * Numbered list. Desktop: hovering or focusing a row slides its image into the
 * panel on the right. Mobile: rows expand on tap to show a line of detail.
 */
export function ServicesList({ items, images }: { items: { title: string; body: string }[]; images: ReactNode[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-12" onMouseLeave={() => setActive(null)}>
      <ol className="border-t hairline lg:col-span-8">
        {items.map((s, i) => {
          const isOpen = open === i;
          return (
            <li
              key={s.title}
              className="border-b hairline"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              data-reveal="fade"
              style={{ ["--delay" as string]: `${i * 70}ms` }}
            >
              {/* Desktop row */}
              <div className="group hidden grid-cols-8 items-baseline gap-8 py-8 lg:grid">
                <span className="label col-span-1 text-taupe-ink">0{i + 1}</span>
                <h3
                  className={`col-span-4 font-display text-h3 transition-transform duration-500 ease-gk ${active === i ? "translate-x-3" : ""}`}
                >
                  {s.title}
                </h3>
                <p className={`col-span-3 text-small transition-colors duration-500 ${active === i ? "text-espresso" : "text-taupe-ink"}`}>{s.body}</p>
              </div>
              {/* Mobile row */}
              <h3 className="lg:hidden">
                <button
                  type="button"
                  className="flex min-h-[4.5rem] w-full items-center gap-5 py-4 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`svc-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="label w-8 text-taupe-ink">0{i + 1}</span>
                  <span className="flex-1 font-display text-h3">{s.title}</span>
                  <Plus className={`text-xl transition-transform duration-400 ease-gk ${isOpen ? "rotate-45" : ""}`} />
                </button>
              </h3>
              <div
                id={`svc-${i}`}
                className="grid transition-[grid-template-rows] duration-500 ease-gk lg:hidden"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 pl-[3.25rem] text-taupe-ink">{s.body}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Desktop image panel */}
      <div className="relative hidden lg:col-span-3 lg:col-start-10 lg:block" aria-hidden>
        <div className="sticky top-28 aspect-[3/4] w-full overflow-hidden">
          {images.map((img, i) => (
            <div
              key={i}
              className="absolute inset-0 transition-[clip-path] duration-700 ease-gk"
              style={{ clipPath: active === i ? "inset(0 0 0 0)" : "inset(100% 0 0 0)", zIndex: active === i ? 2 : 1 }}
            >
              {img}
            </div>
          ))}
          <div
            className="absolute inset-0 grid place-items-center border hairline transition-opacity duration-500"
            style={{ opacity: active == null ? 1 : 0 }}
          >
            <span className="font-display text-h3 text-taupe">Gokulum Homes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
