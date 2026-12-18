"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ComponentProps, type MouseEvent } from "react";
import { scrollToTarget } from "@/lib/scroll";
import { prefersReducedMotion } from "@/lib/gsap";

const WIPE_MS = 520;
const EVT_START = "gk:transition-start";

type Props = ComponentProps<typeof Link> & { href: string };

/**
 * Link with a short espresso wipe between pages. Same-page hash links scroll
 * smoothly instead. Modified clicks (new tab etc.) behave normally.
 */
export function TransitionLink({ href, onClick, ...rest }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;

    // Same page: smooth-scroll to the anchor (or the top).
    if (url.pathname === pathname) {
      e.preventDefault();
      if (url.hash) {
        scrollToTarget(url.hash, -72);
        history.replaceState(null, "", url.hash);
      } else {
        scrollToTarget(0);
      }
      return;
    }

    if (prefersReducedMotion()) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent(EVT_START));
    window.setTimeout(() => router.push(href, { scroll: !url.hash }), WIPE_MS);
  };

  return <Link href={href} onClick={handle} {...rest} />;
}

/** The wipe panel itself. Covers on click, uncovers once the new route renders. */
export function PageTransitionOverlay() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const covering = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onStart = () => {
      covering.current = true;
      el.style.transition = "none";
      el.style.transformOrigin = "bottom";
      el.style.transform = "scaleY(0)";
      el.style.visibility = "visible";
      void el.offsetHeight;
      el.style.transition = `transform ${WIPE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      el.style.transform = "scaleY(1)";
    };
    window.addEventListener(EVT_START, onStart);
    return () => window.removeEventListener(EVT_START, onStart);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !covering.current) return;
    covering.current = false;
    const t = window.setTimeout(() => {
      el.style.transformOrigin = "top";
      el.style.transform = "scaleY(0)";
      window.setTimeout(() => (el.style.visibility = "hidden"), WIPE_MS);
    }, 80);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[70] bg-espresso"
      style={{ transform: "scaleY(0)", visibility: "hidden" }}
    />
  );
}
