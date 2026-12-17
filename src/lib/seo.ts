import { site } from "@/content/site";
import type { Project } from "@/content/projects";

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

export const personJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.designation,
  email: `mailto:${site.email}`,
  image: absoluteUrl("/sunny.jpg"),
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: site.company },
  knowsAbout: ["React.js", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "RTK Query", "Frontend Engineering"],
  sameAs: [site.socials.github.href, site.socials.linkedin.href, site.socials.x.href],
});

export const caseStudyJsonLd = (p: Project) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: `${p.title}: ${p.category}`,
  description: p.seoDescription,
  url: absoluteUrl(`/work/${p.slug}`),
  author: { "@type": "Person", name: site.name, url: site.url },
  about: p.stack,
  inLanguage: "en",
});

export const breadcrumbJsonLd = (p: Project) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/#work") },
    { "@type": "ListItem", position: 3, name: p.title, item: absoluteUrl(`/work/${p.slug}`) },
  ],
});
