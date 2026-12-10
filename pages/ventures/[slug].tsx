import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import Seo from '../../components/seo';
import {
  Badge,
  Chip,
  Container,
  ExternalLink,
  Section,
} from '../../components/ui';
import { BrowserFrame } from '../../components/parts';
import { getVenture, ventures, Venture } from '../../content/ventures';
import { getPost } from '../../content/writing';
import { breadcrumbJsonLd } from '../../lib/jsonld';

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: ventures.map((v) => ({ params: { slug: v.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ slug: string }> = async ({
  params,
}) => {
  const slug = params?.slug as string;
  if (!getVenture(slug)) return { notFound: true };
  return { props: { slug } };
};

function H2({ children }: { children: string }) {
  return (
    <h2 className="font-display text-3xl font-normal md:text-[2rem]">
      {children}
    </h2>
  );
}

export default function VenturePage({ slug }: { slug: string }) {
  const v = getVenture(slug) as Venture;
  const story = getPost(v.storySlug);
  const path = `/ventures/${v.slug}`;
  const campaign = `venture-${v.slug}`;

  return (
    <>
      <Seo
        title={`${v.name} — ${v.pitch} | Wasif Jameel`}
        description={v.description}
        path={path}
        jsonLd={[
          breadcrumbJsonLd([
            { name: 'Ventures', path: '/ventures' },
            { name: v.name, path },
          ]),
        ]}
      />

      <Container className="py-16 md:py-24">
        <p className="text-sm text-muted">
          <Link href="/ventures" className="hover:text-accent">
            Ventures
          </Link>{' '}
          / {v.name}
        </p>
        <div className="mt-4 h-1 w-16 rounded" style={{ background: v.brand }} />
        <h1 className="mt-6 font-display text-5xl font-normal md:text-6xl">
          {v.name}
        </h1>
        <p className="mt-4 max-w-2xl text-xl text-muted">{v.pitch}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Badge>{v.type}</Badge>
          <Badge tone="accent">{v.status}</Badge>
          <span className="text-sm text-muted">· My role: {v.role}</span>
        </div>
        <div className="mt-8">
          <ExternalLink
            href={v.url}
            variant="primary"
            campaign={campaign}
            venture={v.slug}>
            Visit {v.host}
          </ExternalLink>
        </div>
      </Container>

      <Section className="border-t border-line">
        <div className="max-w-article space-y-12">
          <div>
            <H2>The problem</H2>
            <p className="mt-4 text-muted">{v.problem}</p>
          </div>
          <div>
            <H2>What it does</H2>
            <ul className="mt-4 space-y-3">
              {v.features.map((f) => (
                <li key={f} className="flex gap-3 text-muted">
                  <span aria-hidden="true" className="text-accent">
                    ✓
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              <span className="font-medium text-fg">Who it&apos;s for:</span>{' '}
              {v.audience}
            </p>
          </div>
        </div>
      </Section>

      <Section className="border-t border-line">
        <H2>Screenshots</H2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <BrowserFrame label={v.name} />
          <BrowserFrame label={v.name} />
        </div>
      </Section>

      <Section className="border-t border-line">
        <div className="max-w-article">
          <H2>How it&apos;s built</H2>
          {v.stack.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {v.stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          )}
          <p className="mt-4 text-muted">{v.howBuilt}</p>
          <div className="mt-12">
            <H2>Results so far</H2>
            <p className="mt-4 text-muted">{v.results}</p>
          </div>
        </div>
      </Section>

      <Section className="border-t border-line">
        <div className="grid gap-6 md:grid-cols-2">
          {story && (
            <div className="rounded-card border border-line bg-surface p-6">
              <p className="text-sm text-muted">Read the full story</p>
              <p className="mt-2 text-lg font-semibold leading-snug">
                {story.title}
              </p>
              <Link
                href={`/writing/${story.slug}`}
                className="mt-4 inline-block text-accent">
                Read the article →
              </Link>
            </div>
          )}
          <div className="flex flex-col items-start justify-center rounded-card border border-line bg-surface p-6">
            <p className="text-lg font-semibold">{v.cta}</p>
            <div className="mt-4">
              <ExternalLink
                href={v.url}
                variant="primary"
                campaign={`${campaign}-cta`}
                venture={v.slug}>
                {v.cta}
              </ExternalLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
