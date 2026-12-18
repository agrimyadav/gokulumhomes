"use client";

import { useId, useState, type FormEvent } from "react";
import { projects } from "@/content/projects";
import { site, telHref, whatsappHref } from "@/content/site";
import { GENERAL_ENQUIRY, UPCOMING_ENQUIRY, validateEnquiry, type EnquiryErrors } from "@/lib/enquiry";
import { Phone, WhatsApp } from "@/components/ui/Icons";

type Props = {
  project?: string;
  /** Hide the project dropdown (e.g. "register interest" form). */
  fixedProject?: boolean;
  dark?: boolean;
  submitLabel?: string;
  compact?: boolean;
};

const OPTIONS = [GENERAL_ENQUIRY, ...projects.map((p) => p.name), UPCOMING_ENQUIRY];

export function EnquiryForm({ project, fixedProject, dark, submitLabel = "Send enquiry", compact }: Props) {
  const uid = useId();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [name, setName] = useState("");

  const muted = dark ? "text-mist" : "text-taupe-ink";
  const id = (k: string) => `${uid}-${k}`;

  /** Once a field has shown an error, re-check it as the visitor types, so the layout settles before they press Send. */
  const recheck = (k: keyof EnquiryErrors) => (e: { currentTarget: HTMLInputElement }) => {
    if (!errors[k] || !e.currentTarget.form) return;
    const fd = new FormData(e.currentTarget.form);
    const next = validateEnquiry({
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      project: String(fd.get("project") ?? project ?? GENERAL_ENQUIRY),
    });
    setErrors((prev) => ({ ...prev, [k]: next[k] }));
  };

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      message: String(fd.get("message") ?? ""),
      project: String(fd.get("project") ?? project ?? GENERAL_ENQUIRY),
      company: String(fd.get("company") ?? ""),
      source: typeof window !== "undefined" ? window.location.pathname : "",
    };
    const errs = validateEnquiry(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(id(first))?.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setName(data.name.trim().split(" ")[0]);
        setState("done");
      } else {
        if (json.errors) setErrors(json.errors);
        setServerMsg(json.error ?? "Something went wrong. Please call or WhatsApp us instead.");
        setState("error");
      }
    } catch {
      setServerMsg("You seem to be offline. Please call or WhatsApp us instead.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div role="status" aria-live="polite" className="py-6">
        <p className="font-display text-h3">Thank you{name ? `, ${name}` : ""}.</p>
        <p className={`mt-4 max-w-sm ${muted}`}>
          We have your details and will call you shortly. If it&rsquo;s easier, message us on WhatsApp any time.
        </p>
        <a href={whatsappHref(project)} target="_blank" rel="noopener" className="btn btn-ghost mt-8">
          <WhatsApp className="text-lg" /> WhatsApp us
        </a>
      </div>
    );
  }

  const err = (k: keyof EnquiryErrors) =>
    errors[k] ? (
      <p id={id(`${k}-err`)} className={`mt-2 text-small ${dark ? "text-[#e7b8a8]" : "text-[#8a3b2c]"}`}>
        {errors[k]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} className={compact ? "space-y-6" : "space-y-8"} aria-describedby={id("note")}>
      <div>
        <label htmlFor={id("name")} className={`label ${muted}`}>
          Name
        </label>
        <input
          id={id("name")}
          name="name"
          autoComplete="name"
          className="field"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? id("name-err") : undefined}
          onChange={recheck("name")}
        />
        {err("name")}
      </div>

      <div>
        <label htmlFor={id("phone")} className={`label ${muted}`}>
          Phone
        </label>
        <div className="flex items-end gap-3">
          <span className="pb-[0.8rem] text-base" aria-hidden>
            +91
          </span>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="98XXX XXXXX"
            className="field placeholder:text-taupe"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? id("phone-err") : undefined}
            onChange={recheck("phone")}
          />
        </div>
        {err("phone")}
      </div>

      {!fixedProject ? (
        <div>
          <label htmlFor={id("project")} className={`label ${muted}`}>
            Home
          </label>
          <select
            id={id("project")}
            name="project"
            defaultValue={project ?? GENERAL_ENQUIRY}
            className={`field appearance-none bg-[length:12px] bg-[right_0.25rem_center] bg-no-repeat ${dark ? "[&>option]:text-espresso" : ""}`}
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%23${dark ? "a89c8f" : "665a50"}' stroke-width='1.2'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E")`,
            }}
          >
            {OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {err("project")}
        </div>
      ) : (
        <input type="hidden" name="project" value={project ?? UPCOMING_ENQUIRY} />
      )}

      <div>
        <label htmlFor={id("message")} className={`label ${muted}`}>
          Message <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <textarea id={id("message")} name="message" rows={compact ? 2 : 3} className="field resize-none" />
        {err("message")}
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
        <button type="submit" className="btn btn-solid min-w-44" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : submitLabel}
        </button>
        <p id={id("note")} className={`text-small ${muted}`}>
          Or call{" "}
          <a href={telHref} className="link-underline whitespace-nowrap">
            {site.contact.phoneDisplay}
          </a>
        </p>
      </div>

      {state === "error" && (
        <div role="alert" className={`text-small ${dark ? "text-[#e7b8a8]" : "text-[#8a3b2c]"}`}>
          <p>{serverMsg}</p>
          <div className="mt-3 flex gap-5">
            <a href={telHref} className="inline-flex items-center gap-2 link-underline">
              <Phone /> Call
            </a>
            <a href={whatsappHref(project)} target="_blank" rel="noopener" className="inline-flex items-center gap-2 link-underline">
              <WhatsApp /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
