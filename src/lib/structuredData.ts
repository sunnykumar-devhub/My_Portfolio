import { SITE_URL } from '../config/site';
import { education, experience, profile, skillGroups, socialLinks } from '../data/profile';
import { SITE_NAME } from './seo';

// schema.org data (JSON-LD) so search engines understand who the site is about. One Person, referenced by @id
// from the WebSite and from each page's ProfilePage / BreadcrumbList, instead of repeating it.

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

// "JWT, OTP & RBAC" → "JWT", "OTP", "RBAC"
const topics = [...new Set(skillGroups.flatMap((group) => group.skills).flatMap((skill) => skill.split(/\s*(?:,|&)\s*/)))];

export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: profile.name,
      url: SITE_URL,
      image: `${SITE_URL}/sunny.jpg`,
      email: `mailto:${profile.email}`,
      jobTitle: profile.role,
      description: profile.intro,
      worksFor: { '@type': 'Organization', name: `${experience[0].company} Private Limited` },
      address: { '@type': 'PostalAddress', addressLocality: profile.city, addressRegion: profile.region, addressCountry: 'IN' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
      knowsAbout: topics,
      sameAs: socialLinks.filter((link) => link.href.startsWith('http')).map((link) => link.href),
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      description: `Portfolio of ${profile.name}, ${profile.role}.`,
      inLanguage: 'en',
      author: { '@id': PERSON_ID },
    },
  ],
};

// Google's ProfilePage type: marks the page as being about the Person above
export const profilePageJsonLd = (path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: `${SITE_URL}${path}`,
  isPartOf: { '@id': WEBSITE_ID },
  // Google needs the person's name on the page's main entity itself, not only on the referenced Person
  mainEntity: { '@type': 'Person', '@id': PERSON_ID, name: profile.name, url: SITE_URL },
});

// Home › (parent ›) page
export const breadcrumbJsonLd = (name: string, path: string, parent?: { name: string; path: string }) => {
  const trail = [{ name: 'Home', path: '' }, ...(parent ? [parent] : []), { name, path }];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  };
};
