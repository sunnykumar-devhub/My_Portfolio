"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { navItems, site, type SectionId } from "@/content/site";
import { Close, Download, Menu, Search } from "@/components/icons";
import { ShortcutHint } from "@/components/ui/ShortcutHint";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { openCommandMenu } from "@/lib/commandMenu";

export function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Hairline + background once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section: the section crossing a band near the top of the viewport.
  useEffect(() => {
    if (!onHome) return;
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        update();
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    // The last section is shorter than the viewport, so at the very bottom it never reaches the band.
    const atBottom = () =>
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4;
    function update() {
      if (atBottom()) return setActive(navItems[navItems.length - 1].id);
      const current = navItems.find((n) => visible.get(n.id));
      setActive(current ? current.id : null);
    }
    window.addEventListener("scroll", update, { passive: true });
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [onHome]);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) menuButton.current?.focus();
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside, close if resized to desktop.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const firstLink = panel.current?.querySelector<HTMLElement>("a,button");
    firstLink?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panel.current) {
        const focusables = [
          menuButton.current,
          ...panel.current.querySelectorAll<HTMLElement>("a,button"),
        ].filter(Boolean) as HTMLElement[];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && close(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  const hrefFor = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  // Menu links: the body is scroll-locked while the menu is open, so a native anchor jump
  // would do nothing. Close first, then scroll once the lock is released.
  const goFromMenu = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    close(false);
    if (!onHome) return; // let the browser navigate to /#id
    e.preventDefault();
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      target.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
      history.pushState(null, "", `#${id}`);
    });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        // No backdrop-filter while the menu is open: it would make the header the containing
        // block for the fixed menu panel and clip it to the header's height.
        open
          ? "border-b border-line bg-canvas"
          : scrolled
            ? "border-b border-line bg-canvas/85 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/75"
            : "border-b border-transparent bg-canvas"
      }`}
    >
      <nav
        aria-label="Primary"
        className="container-page flex h-16 items-center justify-between gap-6"
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-display text-[0.95rem] font-semibold tracking-[-0.02em]"
          aria-label="Sunny Kumar, home"
          onClick={() => open && close(false)}
        >
          <span
            aria-hidden
            className="grid size-7 place-items-center rounded-md bg-ink font-mono text-[0.7rem] font-medium tracking-normal text-canvas transition-transform duration-300 group-hover:-rotate-6"
          >
            SK
          </span>
          {site.name}
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={hrefFor(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative rounded-full px-3 py-2 text-sm transition-colors duration-200 ${
                      isActive ? "text-ink" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {isActive ? (
                      <m.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-muted"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 36,
                        }}
                      />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={openCommandMenu}
            aria-label="Open command menu"
            aria-keyshortcuts="Meta+K Control+K"
            className="ml-2 inline-flex h-9 items-center gap-2 rounded-full border border-line px-3 text-sm text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
          >
            <Search size={14} />
            <ShortcutHint />
          </button>
          <ThemeToggle className="ml-1" />
          <a
            href={site.resume.href}
            download={site.resume.filename}
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-medium text-canvas transition-colors hover:bg-ink/85"
          >
            <Download size={15} />
            Résumé
          </a>
        </div>

        <div className="-mr-2 flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={() => {
              if (open) close(false);
              openCommandMenu();
            }}
            aria-label="Open command menu"
            className="grid size-11 place-items-center rounded-full text-ink-2 transition-colors hover:bg-muted hover:text-ink"
          >
            <Search size={18} />
          </button>
          <ThemeToggle className="size-11" />
          <button
            ref={menuButton}
            type="button"
            className="grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-muted"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-canvas md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="container-page flex min-h-full flex-col pt-6 pb-10">
              <ul className="flex flex-col">
                {navItems.map((item, i) => (
                  <m.li
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 * i + 0.04, duration: 0.35 }}
                    className="border-b border-line"
                  >
                    <a
                      href={hrefFor(item.id)}
                      onClick={(e) => goFromMenu(e, item.id)}
                      className="flex items-baseline justify-between py-4 font-display text-[1.75rem] font-semibold tracking-[-0.03em]"
                    >
                      {item.label}
                      <span className="label-mono">0{i + 1}</span>
                    </a>
                  </m.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <a
                  href={site.resume.href}
                  download={site.resume.filename}
                  onClick={() => close(false)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink text-sm font-medium text-canvas"
                >
                  <Download size={16} /> Download Résumé
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={site.socials.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-line-strong text-sm font-medium"
                  >
                    GitHub
                  </a>
                  <a
                    href={site.socials.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-line-strong text-sm font-medium"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
