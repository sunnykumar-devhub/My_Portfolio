"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "@/components/icons";

export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard API unavailable (insecure context): fall back to a hidden textarea.
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-ink/40 active:scale-[0.98] ${className}`}
      aria-label={copied ? "Email address copied" : `Copy email address ${email}`}
    >
      <span className="relative inline-flex size-4 items-center justify-center">
        <Copy
          size={16}
          className={`absolute transition-all duration-300 ${copied ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}
        />
        <Check
          size={16}
          className={`absolute text-accent transition-all duration-300 ${copied ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
        />
      </span>
      <span>{copied ? "Copied" : "Copy email"}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
}
