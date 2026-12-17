import { expertise } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

// Bento layout on large screens: 7 groups fill a 3-column grid exactly (2+1 / 1+1+1 / 1+2).
const span = (i: number, n: number) => (i === 0 || i === n - 1 ? "lg:col-span-2" : "");

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          id="expertise-title"
          index="03"
          label="Expertise"
          title="The toolkit behind the work."
          lead="Grouped by what each tool is for. No proficiency bars: the case studies show how these are used."
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((g, i) => (
            <Reveal
              as="li"
              key={g.label}
              delay={(i % 3) * 0.05}
              className={`${span(i, expertise.length)} ${i === expertise.length - 1 && expertise.length % 2 === 1 ? "sm:col-span-2" : ""}`}
            >
              <div
                data-spotlight
                className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong md:p-7"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.015em]">{g.label}</h3>
                  <span className="label-mono text-accent">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-3">{g.note}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5 pt-0 md:mt-auto md:pt-8" aria-label={`${g.label} tools`}>
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="rounded-full border border-line bg-canvas px-3 py-1 text-[0.8125rem] font-medium text-ink"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
