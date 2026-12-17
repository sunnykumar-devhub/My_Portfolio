import { MoreWork } from "@/components/work/MoreWork";
import Link from "next/link";
import { projects, subtitleOf, type Project } from "@/content/projects";
import { ArrowUpRight } from "@/components/icons";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VisualStage } from "@/components/work/VisualStage";

function Meta({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 label-mono">
      <span className="text-accent">{p.index}</span>
      <span>
        <span aria-hidden>— </span>
        {p.category}
      </span>
    </div>
  );
}

function CaseLink({ p }: { p: Project }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="group/link mt-5 inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-medium text-ink"
      aria-label={`Read the ${p.title} case study`}
    >
      <span className="link-underline">Read case study</span>
      <ArrowUpRight size={15} className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
    </Link>
  );
}

// Three headline figures for a card: skip role counts, which read as trivia next to scale numbers.
const cardStats = (p: Project) => (p.stats ?? []).filter((st) => !/roles?\b/i.test(st.label)).slice(0, 3);

function StatRow({ p, className = "" }: { p: Project; className?: string }) {
  const stats = cardStats(p);
  if (!stats.length) return null;
  return (
    <dl className={`grid grid-cols-3 border-y border-line ${className}`}>
      {stats.map((st, k) => (
        <div key={st.label} className={`py-3 ${k > 0 ? "border-l border-line pl-3" : ""}`}>
          <dt className="sr-only">{st.label}</dt>
          <dd>
            <span className="block font-display text-xl font-semibold tracking-[-0.02em] tabular-nums">{st.value}</span>
            <span aria-hidden="true" className="mt-0.5 block text-xs leading-snug text-ink-3">{st.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Index() {
  return (
    <nav aria-label="Projects" className="mb-16 md:mb-24">
      <ol className="border-t border-line">
        {projects.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <a
              href={`#project-${p.slug}`}
              className="group grid min-h-14 grid-cols-[2.25rem_1fr_auto] items-center gap-x-4 py-3.5 transition-colors hover:text-accent md:grid-cols-[3rem_1.2fr_1fr_1fr_auto]"
            >
              <span className="label-mono text-accent">{p.index}</span>
              <span className="font-display text-base font-semibold tracking-[-0.01em] md:text-lg">{p.title}</span>
              <span className="hidden text-sm text-ink-2 md:block">{p.category}</span>
              <span className="hidden text-sm text-ink-3 md:block">{p.sector}</span>
              <ArrowUpRight
                size={15}
                className="rotate-90 text-ink-3 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-accent"
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Featured({ p }: { p: Project }) {
  return (
    <Reveal as="article" id={`project-${p.slug}`} className="group scroll-mt-24">
      <Link href={`/work/${p.slug}`} tabIndex={-1} aria-hidden className="block">
        <VisualStage kind={p.visual} size="lg" interactive morph={`stage-${p.slug}`} />
      </Link>
      <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <Meta p={p} />
          <h3 className="display mt-3 text-3xl leading-[1.05] md:text-[2.75rem]">
            <Link href={`/work/${p.slug}`} className="hover:text-accent transition-colors">
              {p.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-ink-2">{subtitleOf(p)}</p>
          <p className="mt-4 label-mono">{p.role}</p>
          <StatRow p={p} className="mt-8 hidden md:grid" />
        </div>
        <div className="md:col-span-7">
          <p className="text-[1.0625rem] leading-relaxed text-ink">{p.summary}</p>
          <StatRow p={p} className="mt-6 md:hidden" />
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3 py-3 text-[0.9375rem] text-ink-2">
                <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technology">
            {p.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </ul>
          <CaseLink p={p} />
        </div>
      </div>
      <p className="mt-6 text-xs text-ink-3">{p.confidentiality}</p>
    </Reveal>
  );
}


function Row({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <Reveal as="article" id={`project-${p.slug}`} className="group grid scroll-mt-24 items-center gap-8 md:grid-cols-12 md:gap-12">
      <Link
        href={`/work/${p.slug}`}
        tabIndex={-1}
        aria-hidden
        className={`block md:col-span-7 ${flip ? "md:order-2" : ""}`}
      >
        <VisualStage kind={p.visual} interactive morph={`stage-${p.slug}`} />
      </Link>
      <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <Meta p={p} />
        <h3 className="display mt-3 text-[1.75rem] leading-[1.1] md:text-[2rem]">
          <Link href={`/work/${p.slug}`} className="hover:text-accent transition-colors">
            {p.title}
          </Link>
        </h3>
        <p className="mt-4 text-[0.975rem] leading-relaxed text-ink-2">{p.summary}</p>
        <StatRow p={p} className="mt-5" />
        <ul className="mt-5 space-y-2">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed text-ink">
              <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technology">
          {p.stack.slice(0, 6).map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
          {p.stack.length > 6 ? <Chip>{`+${p.stack.length - 6}`}</Chip> : null}
        </ul>
        <CaseLink p={p} />
      </div>
    </Reveal>
  );
}

export function Work() {
  const [featured, ...rest] = projects;
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          id="work-title"
          index="01"
          label="Selected work"
          title="Production applications, built for real people and real workflows."
          lead="Six projects from my work at Codebucket Solutions. The apps are client work under confidentiality, so the visuals are labelled schematics of each workflow, not screenshots."
        />
        <Index />
        <Featured p={featured} />
        <div className="mt-24 space-y-24 md:mt-32 md:space-y-32">
          {rest.map((p, i) => (
            <Row key={p.slug} p={p} flip={i % 2 === 1} />
          ))}
        </div>
        <MoreWork />
      </div>
    </section>
  );
}
