"use client";

import { AnimatePresence, m } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { navItems, site } from "@/content/site";
import { projects } from "@/content/projects";
import { ArrowUpRight, Copy, Download, FileText, GitHub, Hash, LinkedIn, Mail, Moon, Search } from "@/components/icons";
import { toggleTheme } from "@/lib/theme";
import { OPEN_COMMAND_MENU } from "@/lib/commandMenu";

type Item = {
  id: string;
  group: "Navigate" | "Case studies" | "Actions" | "Elsewhere";
  label: string;
  hint?: string;
  keywords?: string;
  icon: ReactNode;
  run: () => void;
};

export default function CommandMenu({
  defaultOpen = false,
  initialQuery,
  onReady,
}: {
  defaultOpen?: boolean;
  /** Text typed before this component mounted (see CommandMenuLauncher). */
  initialQuery?: () => string;
  onReady?: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(defaultOpen);
  const [query, setQuery] = useState(() => initialQuery?.() ?? "");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const returnFocus = useRef<HTMLElement | null>(defaultOpen && typeof document !== "undefined" ? (document.activeElement as HTMLElement | null) : null);
  const listId = useId();

  // Mounted: the input owns the keyboard now, so the launcher can stop buffering.
  useEffect(() => {
    onReady?.();
  }, [onReady]);

  const show = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setIndex(0);
    setOpen(true);
  }, []);

  const hide = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => returnFocus.current?.focus?.());
  }, []);

  // ⌘K / Ctrl+K anywhere; custom event from header buttons.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => {
          if (!v) {
            returnFocus.current = document.activeElement as HTMLElement | null;
            setQuery("");
            setIndex(0);
          }
          return !v;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_MENU, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_MENU, show);
    };
  }, [show]);

  // While open: lock scroll, focus the input, and close on Escape wherever focus is.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => input.current?.focus());
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        hide();
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onEsc);
    };
  }, [open, hide]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 1800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const items = useMemo<Item[]>(() => {
    const goSection = (id: string) => {
      if (pathname === "/") {
        const el = document.getElementById(id);
        if (!el) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        // Wait a frame so the scroll lock is gone before scrolling.
        requestAnimationFrame(() => el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
        history.pushState(null, "", `#${id}`);
      } else {
        router.push(`/#${id}`);
      }
    };
    const external = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

    return [
      { id: "home", group: "Navigate", label: "Home", icon: <Hash />, run: () => (pathname === "/" ? window.scrollTo({ top: 0, behavior: "smooth" }) : router.push("/")) },
      ...navItems.map<Item>((n) => ({ id: `nav-${n.id}`, group: "Navigate", label: n.label, icon: <Hash />, run: () => goSection(n.id) })),
      ...projects.map<Item>((p) => ({
        id: `work-${p.slug}`,
        group: "Case studies",
        label: p.title,
        hint: p.category,
        keywords: `${p.fullTitle} ${p.stack.join(" ")}`,
        icon: <FileText />,
        run: () => router.push(`/work/${p.slug}`),
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: site.email,
        icon: <Copy />,
        run: () => {
          navigator.clipboard?.writeText(site.email).then(
            () => setToast("Email copied"),
            () => setToast(site.email),
          );
        },
      },
      {
        id: "resume",
        group: "Actions",
        label: "Download résumé",
        hint: "PDF",
        keywords: "cv resume",
        icon: <Download />,
        run: () => {
          const a = document.createElement("a");
          a.href = site.resume.href;
          a.download = site.resume.filename;
          a.click();
        },
      },
      { id: "theme", group: "Actions", label: "Toggle dark / light theme", keywords: "dark light mode", icon: <Moon />, run: toggleTheme },
      { id: "github", group: "Elsewhere", label: "GitHub", hint: site.socials.github.handle, icon: <GitHub />, run: () => external(site.socials.github.href) },
      { id: "linkedin", group: "Elsewhere", label: "LinkedIn", hint: site.socials.linkedin.handle, icon: <LinkedIn />, run: () => external(site.socials.linkedin.href) },
      { id: "x", group: "Elsewhere", label: "X", hint: site.socials.x.handle, icon: <ArrowUpRight />, run: () => external(site.socials.x.href) },
      { id: "email", group: "Elsewhere", label: "Send an email", icon: <Mail />, run: () => (window.location.href = `mailto:${site.email}`) },
    ];
  }, [pathname, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.hint ?? ""} ${i.keywords ?? ""} ${i.group}`.toLowerCase().includes(q));
  }, [items, query]);

  const active = filtered[Math.min(index, filtered.length - 1)];

  const choose = (item: Item | undefined) => {
    if (!item) return;
    setOpen(false);
    item.run();
  };

  // Keep the highlighted option in view.
  useEffect(() => {
    if (!active) return;
    list.current?.querySelector(`[data-id="${active.id}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (i + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (i - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Tab") {
      e.preventDefault(); // focus stays in the input; arrows move through options
    }
  };

  let lastGroup = "";

  return (
    <>
      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-[90] flex items-start justify-center px-3 pt-[12vh] sm:px-6">
            <m.div
              aria-hidden
              className="absolute inset-0 bg-canvas/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={hide}
            />
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_30px_80px_-20px_rgb(0_0_0/0.35)]"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 520, damping: 38 }}
              onKeyDown={onKeyDown}
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <Search size={17} className="shrink-0 text-ink-2" />
                <input
                  ref={input}
                  autoFocus
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setIndex(0);
                  }}
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={listId}
                  aria-activedescendant={active ? `${listId}-${active.id}` : undefined}
                  aria-autocomplete="list"
                  aria-label="Search pages, case studies and actions"
                  placeholder="Search pages, case studies, actions…"
                  className="h-14 w-full bg-transparent text-[0.9375rem] text-ink outline-none focus-visible:outline-none placeholder:text-ink-3"
                />
                <kbd className="hidden rounded-md border border-line px-1.5 py-0.5 text-[0.6875rem] text-ink-3 sm:block">ESC</kbd>
              </div>

              <ul ref={list} id={listId} role="listbox" aria-label="Results" className="max-h-[min(60vh,26rem)] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <li className="px-3 py-10 text-center text-sm text-ink-2">No results for “{query}”.</li>
                ) : (
                  filtered.map((item, i) => {
                    const header = item.group !== lastGroup ? item.group : null;
                    lastGroup = item.group;
                    const selected = item === active;
                    return (
                      <li key={item.id} role="presentation">
                        {header ? (
                          <p role="presentation" className="px-3 pt-3 pb-1.5 label-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-3">
                            {header}
                          </p>
                        ) : null}
                        <div
                          id={`${listId}-${item.id}`}
                          data-id={item.id}
                          role="option"
                          aria-selected={selected}
                          onMouseMove={() => setIndex(i)}
                          onClick={() => choose(item)}
                          className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                            selected ? "bg-muted text-ink" : "text-ink-2"
                          }`}
                        >
                          <span className={`shrink-0 ${selected ? "text-accent" : "text-ink-3"}`}>{item.icon}</span>
                          <span className="flex-1 truncate font-medium">{item.label}</span>
                          {item.hint ? <span className="hidden truncate label-mono text-[0.6875rem] sm:block">{item.hint}</span> : null}
                          {item.group === "Elsewhere" && item.id !== "email" ? <ArrowUpRight size={14} className="shrink-0 text-ink-3" /> : null}
                        </div>
                      </li>
                    );
                  })
                )}
              </ul>

              <div className="flex items-center justify-between border-t border-line px-4 py-2.5 label-mono text-[0.6875rem] text-ink-3">
                <span className="flex items-center gap-1.5">
                  <kbd className="rounded border border-line px-1">↑</kbd>
                  <kbd className="rounded border border-line px-1">↓</kbd> to move
                  <kbd className="ml-2 rounded border border-line px-1">↵</kbd> to open
                </span>
                <span>{site.name}</span>
              </div>
            </m.div>
          </div>
        ) : null}
      </AnimatePresence>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[95] flex justify-center">
        <AnimatePresence>
          {toast ? (
            <m.p
              className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-canvas shadow-lg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
            >
              {toast}
            </m.p>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}
