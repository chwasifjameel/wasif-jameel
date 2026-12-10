import Seo from '../../components/seo';
import { Container, SectionHeading } from '../../components/ui';
import { ArticleCard } from '../../components/parts';
import { sortedPosts } from '../../content/writing';
import { breadcrumbJsonLd } from '../../lib/jsonld';

export default function Writing() {
  return (
    <>
      <Seo
        title="Writing — Building in public | Wasif Jameel"
        description="Founder stories and engineering notes from building Lingrix, BetterCPL and Toolsify."
        path="/writing"
        jsonLd={[breadcrumbJsonLd([{ name: 'Writing', path: '/writing' }])]}
      />
      <Container className="py-16 md:py-24">
        <SectionHeading
          as="h1"
          title="Writing"
          intro="How the products get built, what went wrong, and what I learned."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedPosts.map((p) => (
            <ArticleCard key={p.slug} post={p} />
          ))}
        </div>
        <p className="mt-10 text-sm text-muted">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/rss.xml" className="text-accent">
            Subscribe via RSS
          </a>
        </p>
      </Container>
    </>
  );
}
