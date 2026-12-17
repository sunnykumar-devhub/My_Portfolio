import { experience } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-surface py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          id="experience-title"
          index="02"
          label="Experience"
          title="From intern to engineer, on production work from day one."
          lead="Two roles at one company, shipping frontend features for education boards, government departments and SaaS products."
        />

        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <p className="label-mono uppercase tracking-[0.08em]">Company</p>
              <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-[-0.02em]">{experience.company}</h3>
              <p className="mt-2 text-sm text-ink-2">September 2024 — Present</p>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-2">
                Enterprise and government web applications where several kinds of users share one product.
              </p>
            </div>
          </Reveal>

          <ol className="relative md:col-span-8">
            {experience.roles.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.05} className="relative pb-14 pl-8 last:pb-0 md:pl-10">
                {i < experience.roles.length - 1 ? <span aria-hidden className="absolute top-2 bottom-0 left-[5px] w-px bg-line" /> : null}
                <span
                  aria-hidden
                  className={`absolute top-[0.4rem] left-0 size-[11px] rounded-full border-2 ${
                    i === 0 ? "border-accent bg-accent" : "border-line-strong bg-surface"
                  }`}
                />
                <p className="label-mono">
                  <time dateTime={r.start}>{r.period.split(" — ")[0]}</time>
                  {" — "}
                  {r.end ? <time dateTime={r.end}>{r.period.split(" — ")[1]}</time> : "Present"}
                  <span className="mx-2" aria-hidden>
                    ·
                  </span>
                  {r.type}
                </p>
                <h4 className="mt-2 font-display text-[1.375rem] font-semibold leading-tight tracking-[-0.02em] md:text-2xl">{r.title}</h4>
                <p className="mt-3 max-w-2xl text-[0.975rem] leading-relaxed text-ink-2">{r.summary}</p>
                <ul className="mt-5 max-w-2xl space-y-2.5">
                  {r.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink">
                      <span aria-hidden className="mt-[0.6rem] h-px w-3 shrink-0 bg-ink-2" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
