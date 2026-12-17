import Image from "next/image";
import { moreWork } from "@/content/profile";
import { ArrowUpRight } from "@/components/icons";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";

export function MoreWork() {
  return (
    <div className="mt-24 md:mt-32">
      <Reveal>
        <div className="flex items-center gap-3 border-t border-line pt-5">
          <span className="label-mono uppercase tracking-[0.08em]">More work</span>
        </div>
        <h3 className="display mt-6 max-w-3xl text-3xl leading-[1.1] md:text-4xl">
          Personal projects and a client website.
        </h3>
      </Reveal>
      <ul className="mt-10 grid gap-3 md:grid-cols-3">
        {moreWork.map((w, i) => (
          <Reveal as="li" key={w.title} delay={i * 0.05}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-line-strong">
              {w.screenshot ? (
                <Image
                  src={w.screenshot.src}
                  alt={w.screenshot.alt}
                  width={w.screenshot.width}
                  height={w.screenshot.height}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="aspect-[16/9] w-full border-b border-line object-cover object-top"
                />
              ) : null}
              <div className="flex flex-1 flex-col p-6">
                <p className="label-mono">{w.kind}</p>
                <h4 className="mt-2 font-display text-lg font-semibold tracking-[-0.015em]">{w.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{w.description}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology">
                  {w.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </ul>
                {w.links.length ? (
                  <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 text-sm font-medium">
                    {w.links.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline inline-flex min-h-7 items-center gap-1 hover:text-accent"
                        >
                          {l.label}
                          <ArrowUpRight size={14} />
                          <span className="sr-only"> for {w.title} (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
