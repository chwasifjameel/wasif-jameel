import { absoluteUrl } from '../content/site';
import { ventures } from '../content/ventures';
import { posts } from '../content/writing';
import { xmlProps } from '../lib/xml';

const today = () => new Date().toISOString().slice(0, 10);

export const getServerSideProps = xmlProps(() => {
  const urls: { path: string; lastmod: string }[] = [
    ...['/', '/ventures', '/writing', '/about', '/resume', '/contact'].map(
      (path) => ({ path, lastmod: today() })
    ),
    ...ventures.map((v) => ({ path: `/ventures/${v.slug}`, lastmod: today() })),
    ...posts.map((p) => ({ path: `/writing/${p.slug}`, lastmod: p.date })),
    { path: '/apps/bagged', lastmod: today() },
    { path: '/apps/bagged/privacy', lastmod: today() },
    { path: '/apps/bagged/support', lastmod: today() },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${absoluteUrl(u.path)}</loc><lastmod>${u.lastmod}</lastmod></url>`
  )
  .join('\n')}
</urlset>
`;
});

export default function Sitemap() {
  return null;
}
