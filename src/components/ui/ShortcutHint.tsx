"use client";

import { useSyncExternalStore } from "react";

const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const noop = () => () => {};

// "⌘K" on Apple devices, "Ctrl K" elsewhere. The server renders ⌘K.
export function ShortcutHint() {
  const mac = useSyncExternalStore(noop, isMac, () => true);
  return <kbd className="text-[0.6875rem] tracking-wide">{mac ? "⌘K" : "Ctrl K"}</kbd>;
}
