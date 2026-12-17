import Link from "next/link";
import { navItems, site } from "@/content/site";
import { BackToTop } from "./BackToTop";
import { Year } from "./Year";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page grid gap-10 py-12 md:grid-cols-12 md:py-14">
        <div className="md:col-span-5">
          <p className="font-display text-lg font-semibold tracking-[-0.02em]">{site.name}</p>
          <p className="mt-1 text-sm text-ink-2">{site.shortTitle}</p>
          <p className="text-sm text-ink-2">{site.location}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="label-mono mb-3 uppercase tracking-[0.08em]">Navigate</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm md:grid-cols-1">
            {navItems.map((n) => (
              <li key={n.id}>
                <Link href={`/#${n.id}`} className="link-underline inline-flex min-h-7 items-center text-ink-2 hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="label-mono mb-3 uppercase tracking-[0.08em]">Elsewhere</p>
          <ul className="space-y-1 text-sm">
            <li>
              <a href={site.socials.github.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex min-h-7 items-center text-ink-2 hover:text-ink">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={site.socials.linkedin.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex min-h-7 items-center text-ink-2 hover:text-ink">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={site.socials.x.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex min-h-7 items-center text-ink-2 hover:text-ink">
                X<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="link-underline inline-flex min-h-7 items-center text-ink-2 hover:text-ink">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.resume.href} download={site.resume.filename} className="link-underline inline-flex min-h-7 items-center text-ink-2 hover:text-ink">
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-page">
        {/* Signature wordmark: decorative, the name is already in the footer above. */}
        <p
          aria-hidden
          className="wordmark select-none overflow-hidden pt-4 text-center font-display text-[16vw] font-semibold leading-[0.82] tracking-[-0.06em] whitespace-nowrap min-[1216px]:text-[11.6rem]"
        >
          Sunny Kumar
        </p>
        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-line py-6 sm:flex-row sm:items-center">
          <p className="label-mono">
            © <Year /> {site.name}. Designed and built with Next.js.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
