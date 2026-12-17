import Image from "next/image";
import { site } from "@/content/site";
import { ArrowRight, Download, GitHub, LinkedIn, Mail } from "@/components/icons";
import { LocalTime } from "@/components/ui/LocalTime";
import portrait from "../../../public/sunny.jpg";

const facts = [
  { k: "Currently", v: "SDE-I (Frontend), Codebucket Solutions" },
  { k: "Focus", v: "React.js · Next.js · TypeScript" },
  { k: "Building since", v: "September 2024" },
  { k: "Based in", v: site.location },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate">
      <div aria-hidden className="hero-glow" />
      <div className="container-page grid gap-12 pt-10 pb-16 sm:pt-16 md:grid-cols-12 md:gap-10 md:pt-20 md:pb-20 lg:pt-24">
        <div className="md:col-span-7 lg:col-span-8">
          <p className="hero-rise flex flex-wrap items-center gap-x-3 gap-y-2 label-mono" style={{ animationDelay: "0ms" }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-2.5 py-1 text-ink">
              <span aria-hidden className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              Open to Frontend / SDE-I roles
            </span>
            <span>{site.location}</span>
            <span aria-hidden className="text-line-strong">/</span>
            <LocalTime />
          </p>

          <p className="hero-rise mt-8 text-lg font-medium text-ink-2 md:text-xl" style={{ animationDelay: "60ms" }}>
            Hi, I&apos;m Sunny Kumar.
          </p>
          <h1
            id="hero-title"
            className="hero-rise-soft display mt-3 text-[2.6rem] leading-[1.02] sm:text-6xl md:text-[3.4rem] lg:text-[4.6rem] xl:text-[5.25rem]"
            style={{ animationDelay: "120ms" }}
          >
            Building digital experiences that feel <span className="text-gradient">effortless.</span>
          </h1>
          <p
            className="hero-rise mt-7 max-w-[36rem] text-[1.0625rem] leading-relaxed text-ink-2 md:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            I&apos;m a <strong className="font-medium text-ink">Frontend Developer</strong> specializing in React.js, Next.js and
            TypeScript. I build responsive, scalable web applications with a focus on usability, maintainability and engineering
            quality.
          </p>

          <div className="hero-rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "260ms" }}>
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-5 lg:px-6 text-sm font-medium text-canvas transition-colors hover:bg-ink/85 active:scale-[0.98]"
            >
              Explore My Work
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href={site.resume.href}
              download={site.resume.filename}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-surface px-5 lg:px-6 text-sm font-medium transition-colors hover:border-ink/40 active:scale-[0.98]"
            >
              <Download size={16} />
              Download Résumé
            </a>
          </div>

          <ul className="hero-rise mt-8 flex items-center gap-1" style={{ animationDelay: "320ms" }} aria-label="Profiles">
            {[
              { href: site.socials.github.href, label: "GitHub", icon: <GitHub size={18} />, ext: true },
              { href: site.socials.linkedin.href, label: "LinkedIn", icon: <LinkedIn size={17} />, ext: true },
              { href: `mailto:${site.email}`, label: "Email", icon: <Mail size={18} />, ext: false },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm text-ink-2 transition-colors hover:bg-muted hover:text-ink"
                >
                  {s.icon}
                  <span>{s.label}</span>
                  {s.ext ? <span className="sr-only">(opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-rise-soft md:col-span-5 lg:col-span-4" style={{ animationDelay: "180ms" }}>
          <figure className="mx-auto max-w-[22rem] md:ml-auto md:max-w-none">
            <div className="group/portrait relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-muted shadow-[0_24px_60px_-30px_rgb(0_0_0/0.35)]">
              <Image
                src={portrait}
                alt="Portrait of Sunny Kumar in a white shirt against a soft grey background"
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 340px, (min-width: 768px) 38vw, 352px"
                className="object-cover object-[50%_30%] transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/portrait:scale-[1.03] motion-reduce:transform-none"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between label-mono">
              <span>Sunny Kumar</span>
              <span>SDE-I · Frontend</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="container-page">
        <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.k}
              className={`py-5 pr-4 ${i % 2 === 1 ? "border-l border-line pl-4 lg:pl-6" : ""} ${
                i > 0 && i % 2 === 0 ? "lg:border-l lg:border-line lg:pl-6" : ""
              } ${i >= 2 ? "border-t border-line lg:border-t-0" : ""}`}
            >
              <dt className="label-mono">{f.k}</dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug text-ink">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
