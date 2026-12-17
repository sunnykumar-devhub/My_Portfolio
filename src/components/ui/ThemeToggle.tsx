"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "@/components/icons";
import { currentTheme, toggleTheme, type Theme } from "@/lib/theme";

function subscribe(cb: () => void) {
  window.addEventListener("themechange", cb);
  return () => window.removeEventListener("themechange", cb);
}

export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribe, currentTheme, () => null);
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme ? label : "Toggle theme"}
      title={theme ? label : undefined}
      className={`relative grid size-9 place-items-center overflow-hidden rounded-full text-ink-2 transition-colors hover:bg-muted hover:text-ink ${className}`}
    >
      <Sun size={17} className="transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:-translate-y-6 dark:rotate-90 dark:opacity-0" />
      <Moon
        size={16}
        className="absolute translate-y-6 -rotate-90 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:translate-y-0 dark:rotate-0 dark:opacity-100"
      />
    </button>
  );
}
