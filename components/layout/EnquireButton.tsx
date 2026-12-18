"use client";

import type { ReactNode } from "react";
import { openEnquire } from "./EnquireDialog";

export function EnquireButton({ project, className = "btn btn-solid", children = "Enquire" }: { project?: string; className?: string; children?: ReactNode }) {
  return (
    <button type="button" onClick={() => openEnquire(project)} className={className}>
      {children}
    </button>
  );
}
