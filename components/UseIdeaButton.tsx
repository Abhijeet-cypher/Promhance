"use client";

import type { ReactNode } from "react";
import { loadIdea, type Idea } from "@/lib/load-idea";

/** Puts an example into the prompt tool on this page, with its type selected. */
export default function UseIdeaButton({
  idea,
  className,
  children,
}: {
  idea: Idea;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button type="button" onClick={() => loadIdea(idea)} className={className}>
      {children}
    </button>
  );
}
