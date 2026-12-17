import { site } from "@/content/site";
import { ArrowUpRight, Download } from "@/components/icons";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";

const links = [
  { label: "LinkedIn", detail: site.socials.linkedin.handle, href: site.socials.linkedin.href, external: true },
  { label: "GitHub", detail: site.socials.github.handle, href: site.socials.github.href, external: true },
  { label: "X", detail: site.socials.x.handle, href: site.socials.x.href, external: true },
  { label: "Résumé", detail: "PDF download", href: site.resume.href, download: site.resume.filename },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 md:py-36">
      <div className="container-page">
        <Reveal>
          <div className="flex items-center gap-3 border-t border-line pt-5">
            <span className="label-mono text-accent">05</span>
            <span className="label-mono uppercase tracking-[0.08em]">Contact</span>
          </div>
          <h2 id="contact-title" className="display mt-10 max-w-5xl text-[2.5rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            Have something meaningful to build? <span className="text-ink-2">Let&apos;s talk.</span>
          </h2>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-ink-2">
            I&apos;m looking for Frontend, React.js and Next.js roles. The quickest way to reach me is email.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-6">
            <p className="label-mono">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-2 inline-block break-all font-display text-[1.375rem] font-semibold tracking-[-0.02em] sm:text-3xl"
            >
              {site.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:bg-ink/85 active:scale-[0.98]"
              >
                Write an email
              </a>
              <CopyEmail email={site.email} />
            </div>
          </Reveal>

          <Reveal delay={0.06} className="md:col-span-6">
            <ul className="border-t border-line">
              {links.map((l) => (
                <li key={l.label} className="border-b border-line">
                  <a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(l.download ? { download: l.download } : {})}
                    className="group flex min-h-16 items-center justify-between gap-4 py-4 transition-colors"
                  >
                    <span>
                      <span className="block font-display text-lg font-semibold tracking-[-0.01em] transition-colors group-hover:text-accent">
                        {l.label}
                      </span>
                      <span className="block text-sm text-ink-2">{l.detail}</span>
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-canvas">
                      {l.download ? <Download size={16} /> : <ArrowUpRight size={16} />}
                    </span>
                    {l.external ? <span className="sr-only">(opens in a new tab)</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
