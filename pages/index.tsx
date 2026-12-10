import Image from 'next/image';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

import Seo from '../components/seo';
import {
  Badge,
  ButtonLink,
  Card,
  Container,
  Section,
  SectionHeading,
} from '../components/ui';
import {
  ArticleCard,
  YouTubeLite,
  LogoRow,
  Stat,
  TestimonialCard,
  VentureCard,
} from '../components/parts';
import { site } from '../content/site';
import { ventures } from '../content/ventures';
import { sortedPosts } from '../content/writing';
import { testimonials, videoTestimonials } from '../content/resume';
import { personJsonLd } from '../lib/jsonld';
import Link from 'next/link';

// Old single-page anchors can't be redirected server-side.
const HASH_REDIRECTS: Record<string, string> = {
  '#resume': '/resume',
  '#featured-work': '/resume',
  '#about-me': '/about',
  '#contact': '/contact',
};

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    const target = HASH_REDIRECTS[window.location.hash];
    if (target) router.replace(target);
  }, [router]);

  const topTestimonial = testimonials[1];

  return (
    <>
      <Seo
        title="Wasif Jameel — Engineer & Founder of Lingrix and BetterCPL"
        description="Full stack engineer building Lingrix (AI website translation), BetterCPL (landing page optimization for lead gen) and Toolsify (free developer tools). Writing about building in public."
        path="/"
        jsonLd={[personJsonLd()]}
      />

      <section className="overflow-hidden pt-14 md:pt-20">
        <Container className="grid items-end gap-8 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <div className="fade-in pb-10 md:pb-24">
            <h1 className="font-display text-[36px] font-normal leading-[1.1] md:text-[56px]">
              {site.hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">{site.hero.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/#ventures">See what I&apos;m building</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Get in touch
              </ButtonLink>
            </div>
          </div>
          {/* Cut-out portrait standing on a soft accent-tinted arch, so it
              blends with both light and dark themes. */}
          <div className="relative mx-auto w-full max-w-[420px] md:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-x-[8%] bottom-0 top-[6%] rounded-t-full"
              style={{
                background:
                  'linear-gradient(to top, color-mix(in srgb, var(--accent) 6%, transparent), color-mix(in srgb, var(--accent) 22%, transparent))',
              }}
            />
            <Image
              src="/wasif-jameel-hero-cutout.png"
              alt="Wasif Jameel"
              width={1000}
              height={931}
              priority
              sizes="(max-width: 768px) 420px, 480px"
              className="relative h-auto w-full"
            />
          </div>
        </Container>
      </section>

      <Section id="ventures" className="border-t border-line">
        <SectionHeading
          title="What I'm building"
          intro="A SaaS and an agency on the side, alongside my day job."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {ventures
            .filter((v) => v.slug !== 'toolsify')
            .map((v) => (
              <VentureCard key={v.slug} v={v} page="home" />
            ))}
          <Card className="flex h-full flex-col" brand="var(--accent)">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-semibold">Lead Software Engineer</h3>
              <Badge>Day job</Badge>
            </div>
            <p className="mt-3 text-muted">
              I work as a lead software engineer at an international company,
              building and scaling production systems.
            </p>
            <div className="mt-auto pt-6 text-[15px]">
              <Link href="/resume" className="font-medium text-accent hover:opacity-80">
                See my experience
              </Link>
            </div>
          </Card>
        </div>
      </Section>

      <Section className="border-t border-line">
        <SectionHeading title="What I do" />
        <div className="grid gap-8 md:grid-cols-3">
          {site.whatIDo.map((w) => (
            <div key={w.title}>
              <h3 className="text-lg font-semibold">{w.title}</h3>
              <p className="mt-2 text-muted">{w.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-line">
        <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {site.proof.map((p) => (
            <Stat key={p.label} value={p.value} label={p.label} />
          ))}
        </dl>
      </Section>

      <Section className="border-t border-line">
        <div className="mb-10 flex items-end justify-between gap-4">
          <SectionHeading title="Latest writing" />
          <Link href="/writing" className="mb-10 text-accent">
            All writing →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {sortedPosts.slice(0, 3).map((p) => (
            <ArticleCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>

      <Section className="border-t border-line">
        <SectionHeading title="Selected client work" />
        <LogoRow />
        <p className="mt-8">
          <Link href="/resume" className="text-accent">
            See full resume →
          </Link>
        </p>
      </Section>

      <Section className="border-t border-line">
        <div className="max-w-3xl">
          <TestimonialCard {...topTestimonial} />
          <p className="mt-4">
            <Link href="/resume#testimonials" className="text-accent">
              More testimonials →
            </Link>
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {videoTestimonials.map((v) => (
            <YouTubeLite key={v.id} id={v.id} title={v.title} />
          ))}
        </div>
      </Section>

      <Section className="border-t border-line">
        <div className="text-center">
          <h2 className="font-display text-4xl">Building something? Let&apos;s talk.</h2>
          <div className="mt-8">
            <ButtonLink href="/contact">Get in touch</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
