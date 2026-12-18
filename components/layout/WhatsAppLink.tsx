"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { whatsappHref } from "@/content/site";
import { getProject } from "@/content/projects";

/** WhatsApp link whose prefilled message names the home being viewed. */
export function WhatsAppLink({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = usePathname();
  const project = pathname.startsWith("/homes/") ? getProject(pathname.split("/")[2] ?? "")?.name : undefined;
  return (
    <a href={whatsappHref(project)} target="_blank" rel="noopener" className={className}>
      {children}
    </a>
  );
}
