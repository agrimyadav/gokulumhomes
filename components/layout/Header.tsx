"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { TransitionLink } from "./PageTransition";
import { openEnquire } from "./EnquireDialog";
import { MobileMenu } from "./MobileMenu";
import { site } from "@/content/site";
import { getProject } from "@/content/projects";
import { NAV } from "@/content/nav";

/**
 * Hides on scroll down, returns on scroll up. Light text while it sits over
 * a dark hero (pages mark that with [data-header-dark] on the hero).
 */
export function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [menu, setMenu] = useState(false);
  const last = useRef(0);

  const projectName = pathname.startsWith("/homes/") ? getProject(pathname.split("/")[2] ?? "")?.name : undefined;

  useEffect(() => {
    const check = () => {
      const y = window.scrollY;
      const dy = y - last.current;
      if (Math.abs(dy) > 6) {
        setHidden(dy > 0 && y > 160);
        last.current = y;
      }
      setAtTop(y < 24);
      const mobile = window.innerWidth < 1024;
      const darkZones = document.querySelectorAll<HTMLElement>(
        mobile ? "[data-header-dark], [data-header-dark-mobile]" : "[data-header-dark]",
      );
      let dark = false;
      darkZones.forEach((z) => {
        const r = z.getBoundingClientRect();
        if (r.top <= 40 && r.bottom >= 40) dark = true;
      });
      setOnDark(dark);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  useEffect(() => setMenu(false), [pathname]);

  const light = onDark && !menu;

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[80] -translate-y-24 bg-espresso px-4 py-3 text-ivory transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color] duration-500 ease-gk ${
          hidden && !menu ? "-translate-y-full" : "translate-y-0"
        } ${light ? "text-ivory on-dark" : "text-espresso"} ${
          (!atTop || pathname !== "/") && !light && !menu ? "bg-ivory/92 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="flex h-[4.5rem] items-center justify-between page-x lg:h-20">
          <TransitionLink href="/" className="font-display text-[1.75rem] leading-none tracking-[-0.01em]" aria-label={`${site.name}, home`}>
            Gokulum Homes
          </TransitionLink>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-10 text-small">
              {NAV.map((n) => (
                <li key={n.href}>
                  <TransitionLink href={n.href} className="link-grow py-2">
                    {n.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => openEnquire(projectName)} className="btn btn-ghost hidden min-h-11 px-5 lg:inline-flex">
              Enquire
            </button>
            <button
              type="button"
              className="-mr-3 inline-flex min-h-12 min-w-12 items-center justify-center gap-3 px-3 lg:hidden"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              onClick={() => setMenu((m) => !m)}
            >
              <span className="text-small">{menu ? "Close" : "Menu"}</span>
              <span aria-hidden className="relative block h-3 w-6">
                <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-400 ease-gk ${menu ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-400 ease-gk ${menu ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} projectName={projectName} />
    </>
  );
}
