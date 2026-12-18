"use client";

import { useEffect, useRef, useState } from "react";
import { EnquiryForm } from "./EnquiryForm";
import { Close, WhatsApp } from "@/components/ui/Icons";
import { whatsappHref } from "@/content/site";
import { scroller } from "@/lib/scroll";

const EVENT = "gk:enquire";

/** Open the enquiry panel from anywhere, optionally for a specific home. */
export function openEnquire(project?: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { project } }));
}

/** Side panel with the enquiry form. Native <dialog>: focus trap and Esc for free. */
export function EnquireDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [project, setProject] = useState<string | undefined>();
  const [key, setKey] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const p = (e as CustomEvent<{ project?: string }>).detail?.project;
      setProject(p);
      setKey((k) => k + 1);
      ref.current?.showModal();
      scroller.lenis?.stop();
      requestAnimationFrame(() => setOpen(true));
    };
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);

  const close = () => {
    setOpen(false);
    window.setTimeout(() => ref.current?.close(), 380);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="enquire-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClose={() => {
        setOpen(false);
        scroller.lenis?.start();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-[34rem] bg-transparent p-0 backdrop:bg-espresso/40 backdrop:backdrop-blur-[2px]"
    >
      <div
        className="flex h-full flex-col overflow-y-auto bg-ivory text-espresso transition-transform duration-[450ms] ease-gk"
        style={{ transform: open ? "none" : "translateX(100%)" }}
        data-lenis-prevent
      >
        <div className="flex items-center justify-between page-x py-5">
          <p className="label text-taupe-ink">Enquire</p>
          <button
            type="button"
            onClick={close}
            className="-mr-3 grid size-12 place-items-center text-xl"
            aria-label="Close enquiry form"
          >
            <Close />
          </button>
        </div>
        <div className="flex-1 page-x pb-10">
          <h2 id="enquire-title" className="font-display text-h2">
            {project ? (
              <>
                About <em>{project}</em>
              </>
            ) : (
              <>
                Tell us what <em>you</em> are looking for.
              </>
            )}
          </h2>
          <p className="mt-4 max-w-sm text-taupe-ink">Leave your name and number. We will call you back, usually the same day.</p>
          <div className="mt-10">
            <EnquiryForm key={key} project={project} compact />
          </div>
          <div className="mt-12 border-t hairline pt-6">
            <a href={whatsappHref(project)} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-3 link-grow">
              <WhatsApp className="text-lg" /> Prefer WhatsApp? Message us
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
