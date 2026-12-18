"use client";

import { useEffect, useRef } from "react";
import { TransitionLink } from "./PageTransition";
import { openEnquire } from "./EnquireDialog";
import { site, telHref, whatsappHref } from "@/content/site";
import { Phone, WhatsApp, Instagram } from "@/components/ui/Icons";
import { scroller } from "@/lib/scroll";
import { NAV } from "@/content/nav";


export function MobileMenu({ open, onClose, projectName }: { open: boolean; onClose: () => void; projectName?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    scroller.lenis?.stop();
    const first = ref.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>("a,button");
        const a = f[0], b = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
        else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      scroller.lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      hidden={!open}
      className="fixed inset-0 z-40 flex flex-col bg-ivory pt-[4.5rem] lg:hidden"
    >
      <nav aria-label="Mobile" className="flex-1 page-x pt-8">
        <ul className="border-t hairline">
          {NAV.map((l, i) => (
            <li key={l.href} className="border-b hairline">
              <TransitionLink
                href={l.href}
                onClick={onClose}
                className="flex min-h-[4.75rem] items-baseline justify-between py-3 font-display text-[2.75rem] leading-none"
              >
                {l.label}
                <span className="label text-taupe-ink">0{i + 1}</span>
              </TransitionLink>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            onClose();
            openEnquire(projectName);
          }}
          className="btn btn-solid mt-10 w-full"
        >
          Enquire
        </button>
      </nav>
      <div className="grid grid-cols-2 gap-px border-t hairline bg-[color-mix(in_srgb,var(--color-taupe)_35%,transparent)]">
        <a href={telHref} className="flex min-h-16 items-center justify-center gap-2 bg-ivory">
          <Phone /> Call
        </a>
        <a href={whatsappHref(projectName)} target="_blank" rel="noopener" className="flex min-h-16 items-center justify-center gap-2 bg-ivory">
          <WhatsApp /> WhatsApp
        </a>
      </div>
      <div className="flex items-center justify-between page-x py-4 text-small text-taupe-ink">
        <span>{site.contact.street}</span>
        <a href={site.social[0].href} target="_blank" rel="noopener" className="grid size-11 place-items-center text-lg" aria-label="Instagram">
          <Instagram />
        </a>
      </div>
    </div>
  );
}
