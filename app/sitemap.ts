import type { MetadataRoute } from 'next';
import { SITE_URL } from '../src/config/site';
import { caseStudies } from '../src/data/profile';

const routes = ['/', '/projects', '/about', '/skills', '/contact', ...caseStudies.map((study) => `/projects/${study.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    ...(path === '/' && { images: [`${SITE_URL}/sunny.jpg`] }),
  }));
}
