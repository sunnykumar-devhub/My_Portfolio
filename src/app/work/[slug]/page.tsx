import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects, subtitleOf, type Project } from "@/content/projects";
import { site } from "@/content/site";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { Chip } from "@/components/ui/Chip";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { VisualStage } from "@/components/work/VisualStage";
import { TocSpy } from "@/components/work/TocSpy";
import { breadcrumbJsonLd, caseStudyJsonLd } from "@/lib/seo";

// Every part of a case study depends on the slug, so there is no shared
// App Shell worth reusing across links: a Suspense fallback would only flash
// a skeleton and break the shared-element morph. Each slug is still fully
// prerendered (generateStaticParams) and prefetched per link in production.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Case study not found" };
  const title = `${p.title} — ${p.category} case study`;
  return {
    title,
    description: p.seoDescription,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { type: "article", url: `/work/${p.slug}`, title: `${title} | ${site.name}`, description: p.seoDescription },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description: p.seoDescription },
  };
}

// Optional sections appear in the table of contents only when the project has them.
const tocFor = (p: Project) =>
  [
    { id: "numbers", label: "By the numbers", show: Boolean(p.stats?.length) },
    { id: "context", label: "Context & problem", show: true },
    { id: "key-decision", label: "Key decision", show: Boolean(p.callout) },
    { id: "role", label: "My role", show: true },
    { id: "stack", label: "Technology", show: true },
    { id: "architecture", label: "Architecture", show: true },
    { id: "workflows", label: "Main workflows", show: true },
    { id: "challenges", label: "Engineering challenges", show: true },
    { id: "decisions", label: "Technical decisions", show: true },
    { id: "implementation", label: "Implementation", show: true },
    { id: "results", label: "Results", show: p.results.length > 0 },
    { id: "reflection", label: "What I'd change", show: Boolean(p.reflection?.length) },
    { id: "learnings", label: "Learnings", show: true },
  ].filter((t) => t.show);

function Block({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="border-t border-line pt-8 pb-14 md:pb-16">
      <h2 id={id} className="font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.025em] md:text-[1.75rem]">
        {label}
      </h2>
      <div className="mt-6">{children}</div>
    </Reveal>
  );
}

function Pager({ prev, next }: { prev: Project; next: Project }) {
  return (
    <nav aria-label="More case studies" className="grid border-y border-line sm:grid-cols-2">
      <Link href={`/work/${prev.slug}`} className="group flex flex-col gap-2 py-8 pr-6 sm:border-r sm:border-line">
        <span className="label-mono inline-flex items-center gap-1.5">
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" /> Previous
        </span>
        <span className="font-display text-xl font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent md:text-2xl">
          {prev.title}
        </span>
        <span className="text-sm text-ink-2">{prev.category}</span>
      </Link>
      <Link
        href={`/work/${next.slug}`}
        className="group flex flex-col gap-2 border-t border-line py-8 sm:items-end sm:border-t-0 sm:pl-6 sm:text-right"
      >
        <span className="label-mono inline-flex items-center gap-1.5">
          Next <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
        </span>
        <span className="font-display text-xl font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent md:text-2xl">
          {next.title}
        </span>
        <span className="text-sm text-ink-2">{next.category}</span>
      </Link>
    </nav>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  // Related: the projects not already linked by the previous/next pager.
  const related = projects.filter((x) => ![p.slug, prev.slug, next.slug].includes(x.slug)).slice(0, 2);
  const sections = tocFor(p);

  return (
    <>
      {/* Scroll anchor. Next keeps scroll position if the page's first element is on screen;
          a long article always is, so this 1px marker makes navigation land at the top. */}
      <div aria-hidden className="-mb-px h-px" />
    <article>
      <JsonLd data={caseStudyJsonLd(p)} />
      <JsonLd data={breadcrumbJsonLd(p)} />

      {/* Intro */}
      <header className="container-page pt-8 md:pt-12">
        <Link
          href="/#work"
          className="group inline-flex h-10 items-center gap-1.5 rounded-full pr-3 text-sm text-ink-2 transition-colors hover:text-ink"
        >
          <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" /> All work
        </Link>

        <div className="hero-rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 label-mono md:mt-12">
          <span className="text-accent">Case study {p.index}</span>
          <span>
            <span aria-hidden>— </span>
            {p.category}
          </span>
        </div>
        <h1 className="hero-rise-soft display mt-4 text-[2.75rem] leading-[1.02] sm:text-6xl md:text-7xl" style={{ animationDelay: "60ms" }}>
          {p.title}
        </h1>
        {subtitleOf(p) ? (
          <p className="hero-rise mt-3 text-lg text-ink-2" style={{ animationDelay: "90ms" }}>
            {subtitleOf(p)}
          </p>
        ) : null}

        <div className="hero-rise mt-10 grid gap-10 md:grid-cols-12" style={{ animationDelay: "120ms" }}>
          <p className="text-[1.1875rem] leading-[1.6] text-ink md:col-span-7 md:text-xl">{p.intro}</p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-start text-sm md:col-span-4 md:col-start-9">
            <div>
              <dt className="label-mono">Role</dt>
              <dd className="mt-1 font-medium">{p.role}</dd>
            </div>
            <div>
              <dt className="label-mono">Sector</dt>
              <dd className="mt-1 font-medium">{p.sector}</dd>
            </div>
            <div>
              <dt className="label-mono">{p.team ? "Team" : "Company"}</dt>
              <dd className="mt-1 font-medium">{p.team ?? site.companyShort}</dd>
            </div>
            <div>
              <dt className="label-mono">Core stack</dt>
              <dd className="mt-1 font-medium">{p.stack.slice(0, 3).join(", ")}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="container-page mt-14 md:mt-20">
        {/* Not wrapped in Reveal: it is the target of the shared-element morph from the homepage. */}
        <VisualStage kind={p.visual} size="lg" caption={p.confidentiality} priority morph={`stage-${p.slug}`} />
      </div>

      {/* Body */}
      <div className="container-page mt-20 grid gap-10 md:mt-28 lg:grid-cols-12 lg:gap-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="On this page" data-toc className="sticky top-28">
            <TocSpy ids={sections.map((t) => t.id)} />
            <p className="label-mono uppercase tracking-[0.08em]">On this page</p>
            <ol className="mt-4 space-y-0.5 border-l border-line">
              {sections.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-ink-2 transition-colors hover:border-ink hover:text-ink aria-[current=location]:border-accent aria-[current=location]:font-medium aria-[current=location]:text-ink">
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="max-w-3xl lg:col-span-9 lg:col-start-4">
          {p.stats?.length ? (
            <Block id="numbers" label="By the numbers">
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
                {p.stats.map((st) => (
                  <div key={st.label} className="bg-surface px-5 py-6">
                    <dt className="sr-only">{st.label}</dt>
                    <dd>
                      <span className="block font-display text-[2rem] font-semibold leading-none tracking-[-0.03em] tabular-nums md:text-[2.5rem]">
                        {st.value}
                      </span>
                      <span className="mt-2 block text-sm leading-snug text-ink-2">{st.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              {p.statsNote ? <p className="mt-4 text-xs leading-relaxed text-ink-3">{p.statsNote}</p> : null}
            </Block>
          ) : null}

          <Block id="context" label="Context & problem">
            <p className="text-[1.0625rem] leading-relaxed text-ink-2">{p.context}</p>
            <div className="mt-8 rounded-r-lg border-l-2 border-accent bg-surface px-6 py-5">
              <p className="label-mono text-accent">The problem</p>
              <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink">{p.problem}</p>
            </div>
          </Block>

          {p.callout ? (
            <Block id="key-decision" label="Key decision">
              <div className="relative overflow-hidden rounded-2xl bg-ink px-6 py-7 text-canvas md:px-9 md:py-9">
                <div aria-hidden className="absolute -top-24 -right-16 size-64 rounded-full bg-accent/30 blur-3xl" />
                <p className="relative font-mono text-xs tracking-[0.02em] text-canvas/70">{p.callout.label}</p>
                <p className="relative mt-3 font-display text-2xl font-semibold tracking-[-0.02em] md:text-[1.75rem]">{p.callout.title}</p>
                <p className="relative mt-4 text-[1.0625rem] leading-relaxed text-canvas/85">{p.callout.body}</p>
              </div>
            </Block>
          ) : null}

          <Block id="role" label="My role">
            <p className="label-mono">{p.role}</p>
            <ul className="mt-5 space-y-3">
              {p.responsibilities.map((r) => (
                <li key={r} className="flex gap-3 text-[1.0rem] leading-relaxed text-ink">
                  <span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-ink-2" />
                  {r}
                </li>
              ))}
            </ul>
            {p.credits ? (
              <p className="mt-6 rounded-lg border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-ink-2">
                <span className="font-medium text-ink">Credit where due. </span>
                {p.credits}
              </p>
            ) : null}
          </Block>

          <Block id="stack" label="Technology">
            <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
              {p.stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </ul>
          </Block>

          <Block id="architecture" label="Application architecture">
            <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {p.architecture.map((a) => (
                <div key={a.title} className="bg-surface p-5">
                  <dt className="font-display font-semibold tracking-[-0.01em]">{a.title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink-2">{a.detail}</dd>
                </div>
              ))}
              {p.architecture.length % 2 === 1 ? <div aria-hidden className="hidden bg-surface sm:block" /> : null}
            </dl>
          </Block>

          <Block id="workflows" label="Main workflows">
            <ol className="grid gap-6 sm:grid-cols-2">
              {p.workflows.map((w, k) => (
                <li key={w.title} className="relative border-t border-ink pt-4">
                  <span className="label-mono text-accent">Step {String(k + 1).padStart(2, "0")}</span>
                  <p className="mt-1.5 font-display text-lg font-semibold tracking-[-0.01em]">{w.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{w.detail}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="challenges" label="Engineering challenges">
            <div className="space-y-10">
              {p.challenges.map((c, k) => (
                <div key={c.title} className="grid gap-4 sm:grid-cols-[2.5rem_1fr]">
                  <span className="label-mono pt-1 text-accent">{String(k + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-[-0.01em]">{c.title}</h3>
                    <div className="mt-4 grid gap-5 md:grid-cols-2">
                      <div>
                        <p className="label-mono">Challenge</p>
                        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{c.problem}</p>
                        {c.stakes ? (
                          <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">
                            <span className="font-medium text-ink">Why it mattered: </span>
                            {c.stakes}
                          </p>
                        ) : null}
                      </div>
                      <div>
                        <p className="label-mono">Approach</p>
                        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink">{c.approach}</p>
                      </div>
                    </div>
                    {c.tradeoff || c.outcome ? (
                      <div className="mt-5 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
                        {c.tradeoff ? (
                          <div className="bg-surface p-4">
                            <p className="label-mono">Trade-off</p>
                            <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{c.tradeoff}</p>
                          </div>
                        ) : null}
                        {c.outcome ? (
                          <div className={`bg-surface p-4 ${c.tradeoff ? "" : "md:col-span-2"}`}>
                            <p className="label-mono text-accent">Outcome</p>
                            <p className="mt-1.5 text-sm leading-relaxed text-ink">{c.outcome}</p>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </Block>

          <Block id="decisions" label="Technical decisions">
            <ul className="divide-y divide-line border-y border-line">
              {p.decisions.map((d) => (
                <li key={d.decision} className="grid gap-2 py-5 md:grid-cols-[1fr_1.3fr] md:gap-8">
                  <p className="font-medium text-ink">{d.decision}</p>
                  <p className="text-[0.9375rem] leading-relaxed text-ink-2">{d.why}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="implementation" label="Implementation details">
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {p.implementation.map((im) => (
                <li key={im} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  {im}
                </li>
              ))}
            </ul>
          </Block>

          {p.results.length > 0 ? (
            <Block id="results" label="Verified results">
              <ul className="space-y-4">
                {p.results.map((r) => (
                  <li key={r} className="border-l-2 border-ink pl-5 text-[1.0625rem] leading-relaxed text-ink">
                    {r}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-ink-3">Only outcomes stated on my résumé, measured in the repository or visible in the code. No estimated metrics.</p>
            </Block>
          ) : null}

          {p.reflection?.length ? (
            <Block id="reflection" label="What I'd do differently">
              <ol className="space-y-3">
                {p.reflection.map((r, k) => (
                  <li key={r} className="grid grid-cols-[2rem_1fr] text-[1rem] leading-relaxed text-ink">
                    <span className="label-mono pt-1 text-accent">{String(k + 1).padStart(2, "0")}</span>
                    {r}
                  </li>
                ))}
              </ol>
            </Block>
          ) : null}

          <Block id="learnings" label="Key learnings">
            <ul className="space-y-4">
              {p.learnings.map((l) => (
                <li key={l} className="text-[1.0625rem] leading-relaxed text-ink-2">
                  <span aria-hidden className="mr-2 font-display text-accent">“</span>
                  {l}
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </div>

      {/* Related + pager */}
      <section aria-labelledby="related-title" className="mt-10 bg-surface py-20 md:py-24">
        <div className="container-page">
          <div className="flex items-end justify-between gap-6">
            <h2 id="related-title" className="display text-3xl md:text-4xl">
              Related projects
            </h2>
            <Link href="/#work" className="group hidden min-h-11 items-center gap-1.5 text-sm font-medium sm:inline-flex">
              <span className="link-underline">View all work</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <ul className="mt-10 grid gap-10 md:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/work/${r.slug}`} className="group block">
                  <VisualStage kind={r.visual} interactive morph={`stage-${r.slug}`} />
                  <p className="mt-5 label-mono">
                    <span className="text-accent">{r.index}</span> — {r.category}
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent">
                    {r.title}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-16">
            <Pager prev={prev} next={next} />
          </div>
          <div className="mt-10 flex justify-center">
            <Link
              href="/#work"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium transition-colors hover:border-ink/40"
            >
              <ArrowLeft size={15} /> Back to the portfolio
            </Link>
          </div>
        </div>
      </section>
      {/* Last, not first: Next scrolls to top only if the page's first element is off-screen, and a fixed bar never is. */}
      <div aria-hidden className="read-progress" />
    </article>
    </>
  );
}
