"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { OPEN_COMMAND_MENU } from "@/lib/commandMenu";

type MenuProps = { defaultOpen?: boolean; initialQuery?: () => string; onReady?: () => void };
let cached: ComponentType<MenuProps> | null = null;
const loadMenu = () =>
  import("./CommandMenu").then((m) => {
    cached = m.default;
    return m.default;
  });

// Keeps the command menu's code out of the initial page. The chunk is warmed when the page is
// idle; ⌘K / Ctrl+K or the header button then mounts it. (Not React.lazy: Suspense throttles
// reveals by ~300ms, which made the first open feel slow.)
export function CommandMenuLauncher() {
  const [wanted, setWanted] = useState(false);
  const [Menu, setMenu] = useState<ComponentType<MenuProps> | null>(null);
  const [ready, setReady] = useState(false);
  const buffer = useRef("");
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(() => void loadMenu(), { timeout: 4000 });
    return () => cancel(id);
  }, []);

  useEffect(() => {
    if (wanted) return;
    const open = () => {
      setWanted(true);
      if (cached) setMenu(() => cached);
      else loadMenu().then((C) => setMenu(() => C));
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_MENU, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_MENU, open);
    };
  }, [wanted]);

  // Keys typed between ⌘K and the menu mounting would be lost: collect them and hand them over.
  useEffect(() => {
    if (!wanted || ready) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.length === 1) buffer.current += e.key;
      else if (e.key === "Backspace") buffer.current = buffer.current.slice(0, -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [wanted, ready]);

  return Menu ? <Menu defaultOpen initialQuery={() => buffer.current} onReady={onReady} /> : null;
}
