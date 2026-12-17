import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
  as?: "div" | "li" | "article" | "section" | "header";
  id?: string;
};

// Marks an element for a gentle scroll reveal. RevealObserver (one client component in the layout)
// does the work, so each reveal costs no JavaScript of its own. Without JS, or with reduced motion,
// content is simply visible (see globals.css).
export function Reveal({ children, className, delay = 0, as: Comp = "div", id }: RevealProps) {
  return (
    <Comp id={id} className={className} data-reveal="" style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </Comp>
  );
}
