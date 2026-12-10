import { absoluteUrl, site, SITE_URL } from '../content/site';
import { ventures } from '../content/ventures';

export const personJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.jobTitle,
  url: SITE_URL,
  email: `mailto:${site.email}`,
  description: site.bio,
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'COMSATS University' },
  sameAs: [...site.socials.map((s) => s.href), ...ventures.map((v) => v.url)],
  worksFor: ventures.map((v) => ({
    '@type': 'Organization',
    name: v.name,
    url: v.url,
    founder: { '@type': 'Person', name: site.name, url: SITE_URL },
  })),
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});

export const articleJsonLd = (p: {
  title: string;
  description: string;
  path: string;
  date: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: p.title,
  description: p.description,
  datePublished: p.date,
  mainEntityOfPage: absoluteUrl(p.path),
  author: { '@type': 'Person', name: site.name, url: SITE_URL },
  publisher: { '@type': 'Person', name: site.name, url: SITE_URL },
});
