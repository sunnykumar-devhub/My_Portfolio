import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { renderOg, ogSize } from "@/lib/og";

export const alt = "Sunny Kumar case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  return renderOg({ eyebrow: `Case study ${p.index} — ${p.category}`, title: p.title, subtitle: p.highlights.join(" · ") });
}
