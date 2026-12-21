import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import Seo from '../../components/seo';
import { Container } from '../../components/ui';
import { AuthorBox, RelatedVenture } from '../../components/parts';
import { formatDate, getPost, posts, sortedPosts } from '../../content/writing';
import { articleJsonLd, breadcrumbJsonLd } from '../../lib/jsonld';

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: posts.map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ slug: string }> = async ({
  params,
}) => {
  const slug = params?.slug as string;
  if (!getPost(slug)) return { notFound: true };
  return { props: { slug } };
};

export default function Article({ slug }: { slug: string }) {
  const post = getPost(slug)!;
  const path = `/writing/${post.slug}`;
  const i = sortedPosts.findIndex((p) => p.slug === slug);
  const newer = sortedPosts[i - 1];
  const older = sortedPosts[i + 1];
  const { Body } = post;

  return (
    <>
      <Seo
        title={`${post.seoTitle} | Wasif Jameel`}
        description={post.excerpt}
        path={path}
        type="article"
        canonical={post.canonical}
        publishedTime={post.date}
        jsonLd={[
          articleJsonLd({
            title: post.title,
            description: post.excerpt,
            path,
            date: post.date,
          }),
          ...(post.faq
            ? [
                {
                  '@context': 'https://schema.org',
                  '@type': 'FAQPage',
                  mainEntity: post.faq.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                  })),
                },
              ]
            : []),
          breadcrumbJsonLd([
            { name: 'Writing', path: '/writing' },
            { name: post.title, path },
          ]),
        ]}
      />
      <Container narrow className="py-16 md:py-24">
        <p className="text-sm text-muted">
          <Link href="/writing" className="hover:text-accent">
            Writing
          </Link>{' '}
          · {post.tags.join(', ')}
        </p>
        <h1 className="mt-4 font-display text-4xl font-normal leading-[1.1] md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-muted">
          {formatDate(post.date)} · {post.readingTime} min read
        </p>

        <div className="article-body mt-10">
          <Body />
        </div>

        <div className="mt-16 space-y-6">
          <RelatedVenture slug={post.venture} />
          <AuthorBox />
          <nav
            aria-label="More articles"
            className="flex justify-between gap-6 border-t border-line pt-6 text-[15px]">
            {newer ? (
              <Link href={`/writing/${newer.slug}`} className="text-accent">
                ← {newer.title}
              </Link>
            ) : (
              <span />
            )}
            {older ? (
              <Link
                href={`/writing/${older.slug}`}
                className="text-right text-accent">
                {older.title} →
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </Container>
    </>
  );
}
