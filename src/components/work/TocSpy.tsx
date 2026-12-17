"use client";

import { useEffect } from "react";

// Marks the TOC link for the section currently being read (aria-current + data-active).
export function TocSpy({ ids }: { ids: string[] }) {
  useEffect(() => {
    const links = new Map(
      ids.map((id) => [id, document.querySelector<HTMLAnchorElement>(`[data-toc] a[href="#${id}"]`)] as const),
    );
    const headings = ids.map((id) => document.getElementById(id)).filter((h): h is HTMLElement => Boolean(h));
    const set = (current: string | null) => {
      links.forEach((a, id) => {
        if (!a) return;
        if (id === current) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };
    const update = () => {
      // Last heading that has scrolled above 35% of the viewport.
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const h of headings) if (h.getBoundingClientRect().top <= line) current = h.id;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = headings.at(-1)?.id ?? current;
      set(current);
    };
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);
  return null;
}
