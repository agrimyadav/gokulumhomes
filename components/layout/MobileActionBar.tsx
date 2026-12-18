"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { openEnquire } from "./EnquireDialog";
import { telHref, whatsappHref } from "@/content/site";
import { getProject } from "@/content/projects";
import { Phone, WhatsApp } from "@/components/ui/Icons";

/** Mobile only: Call · WhatsApp · Enquire, appears once the hero is passed. */
export function MobileActionBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const projectName = pathname.startsWith("/homes/") ? getProject(pathname.split("/")[2] ?? "")?.name : undefined;

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-espresso text-ivory on-dark pb-[env(safe-area-inset-bottom)] transition-transform duration-500 ease-gk lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
      inert={!show}
    >
      <div className="grid grid-cols-3 divide-x divide-white/12 text-small">
        <a href={telHref} className="flex min-h-14 items-center justify-center gap-2">
          <Phone /> Call
        </a>
        <a href={whatsappHref(projectName)} target="_blank" rel="noopener" className="flex min-h-14 items-center justify-center gap-2">
          <WhatsApp className="text-base" /> WhatsApp
        </a>
        <button type="button" onClick={() => openEnquire(projectName)} className="flex min-h-14 items-center justify-center gap-2 font-medium text-amber">
          Enquire
        </button>
      </div>
    </div>
  );
}
