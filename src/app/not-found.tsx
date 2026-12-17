import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@/components/icons";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label-mono text-accent">404</p>
      <h1 className="display mt-4 text-5xl md:text-6xl">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-ink-2">The link may be outdated. The work and case studies are all on the homepage.</p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-canvas hover:bg-ink/85"
      >
        <ArrowLeft size={16} /> Back to the portfolio
      </Link>
    </section>
  );
}
