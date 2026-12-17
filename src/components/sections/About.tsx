import { about, certifications, education } from "@/content/profile";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-surface py-24 md:py-32">
      <div className="container-page">
        <SectionHeader id="about-title" index="04" label="About" title="Frontend engineer, product-minded by habit." />
        <div className="grid gap-14 md:grid-cols-12 md:gap-12">
          <Reveal className="space-y-6 md:col-span-7">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={i === 0 ? "text-xl leading-[1.55] text-ink md:text-[1.375rem]" : "text-[1.0625rem] leading-relaxed text-ink-2"}
              >
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-5 md:pl-6">
            <p className="label-mono uppercase tracking-[0.08em]">How I work</p>
            <ol className="mt-4 border-t border-line">
              {about.principles.map((pr, i) => (
                <li key={pr.title} className="grid grid-cols-[2rem_1fr] border-b border-line py-5">
                  <span className="label-mono pt-0.5 text-accent">0{i + 1}</span>
                  <div>
                    <p className="font-display font-semibold tracking-[-0.01em]">{pr.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-2">{pr.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <dl className="mt-8 grid grid-cols-2 gap-6 text-sm">
              <div>
                <dt className="label-mono">Role</dt>
                <dd className="mt-1 text-ink">{site.shortTitle}</dd>
              </div>
              <div>
                <dt className="label-mono">Location</dt>
                <dd className="mt-1 text-ink">{site.location}</dd>
              </div>
            </dl>
            <div className="mt-10 border-t border-line pt-6">
              <p className="label-mono uppercase tracking-[0.08em]">Education</p>
              <p className="mt-3 font-display font-semibold tracking-[-0.01em]">{education.degree}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-2">
                {education.school} · {education.university}
              </p>
              <p className="mt-1 text-sm text-ink-3">
                {education.period} · {education.detail}
              </p>
            </div>
            <div className="mt-8 border-t border-line pt-6">
              <p className="label-mono uppercase tracking-[0.08em]">Certifications</p>
              <ul className="mt-3 space-y-3">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <p className="font-display font-semibold tracking-[-0.01em]">{c.name}</p>
                    <p className="mt-0.5 text-sm text-ink-2">
                      {c.issuer} · {c.date}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
