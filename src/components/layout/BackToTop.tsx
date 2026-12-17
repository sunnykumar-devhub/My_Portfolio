"use client";

import { ArrowUp } from "@/components/icons";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="group inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-sm text-ink transition-colors hover:border-ink/40"
    >
      Back to top
      <ArrowUp size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
