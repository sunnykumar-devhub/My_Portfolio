import Image from "next/image";
import { ViewTransition } from "react";
import type { VisualKind } from "@/content/projects";
import { visualLabel } from "./ProjectVisual";

type Props = {
  kind: VisualKind;
  caption?: string;
  className?: string;
  interactive?: boolean;
  size?: "lg" | "md";
  /** Above-the-fold stages load eagerly. */
  priority?: boolean;
  /** Shared-element name: the same name on two routes morphs one stage into the other. */
  morph?: string;
};

// Muted stage with a faint dot grid that holds a project schematic.
export function VisualStage({ kind, caption, className = "", interactive = false, size = "md", priority = false, morph }: Props) {
  return (
    <figure className={className}>
      <MaybeMorph name={morph}>
      <div
        {...(interactive ? { "data-spotlight": "" } : {})}
        className={`dot-grid relative overflow-hidden rounded-xl border border-line bg-muted ${
          size === "lg" ? "px-3 pt-5 pb-3 sm:px-8 sm:pt-10 sm:pb-6 lg:px-14 lg:pt-14 lg:pb-8" : "px-3 pt-4 pb-2 sm:px-6 sm:pt-8 sm:pb-4"
        }`}
      >
        <div
          className={
            interactive
              ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:-translate-y-1.5 group-hover:scale-[1.012] motion-reduce:transform-none"
              : ""
          }
        >
          {/* Pre-rendered by scripts/render-schematics.tsx: static files keep these
              ~200-node drawings out of the DOM React has to hydrate. */}
          <Image
            src={`/schematics/${kind}.svg`}
            alt={visualLabel(kind)}
            width={1100}
            height={710}
            unoptimized
            priority={priority}
            sizes="(min-width: 1216px) 1100px, 100vw"
            className="schematic block h-auto w-full"
          />
        </div>
      </div>
      </MaybeMorph>
      {caption ? (
        <figcaption className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-ink-3">
          <span aria-hidden className="mt-[0.4rem] size-1.5 shrink-0 rounded-full bg-line-strong" />
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function MaybeMorph({ name, children }: { name?: string; children: React.ReactNode }) {
  if (!name) return <>{children}</>;
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
