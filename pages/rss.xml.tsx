import { absoluteUrl, site } from '../content/site';
import { sortedPosts } from '../content/writing';
import { xmlEscape, xmlProps } from '../lib/xml';

export const getServerSideProps = xmlProps(
  () => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(site.name)} — Writing</title>
    <link>${absoluteUrl('/writing')}</link>
    <description>${xmlEscape(site.bio)}</description>
    <atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml" />
${sortedPosts
  .map(
    (p) => `    <item>
      <title>${xmlEscape(p.title)}</title>
      <link>${absoluteUrl(`/writing/${p.slug}`)}</link>
      <guid>${absoluteUrl(`/writing/${p.slug}`)}</guid>
      <pubDate>${new Date(p.date + 'T00:00:00Z').toUTCString()}</pubDate>
      <description>${xmlEscape(p.excerpt)}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`
);

export default function Rss() {
  return null;
}
