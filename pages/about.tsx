import Image from 'next/image';
import Seo from '../components/seo';
import { Chip, Container, ExternalLink, SectionHeading } from '../components/ui';
import { site } from '../content/site';
import { skillGroups } from '../content/resume';
import { breadcrumbJsonLd, personJsonLd } from '../lib/jsonld';

export default function About() {
  return (
    <>
      <Seo
        title="About — Engineer and founder | Wasif Jameel"
        description="Wasif Jameel is a full stack engineer and founder, building Lingrix, running BetterCPL and making free developer tools at Toolsify."
        path="/about"
        jsonLd={[personJsonLd(), breadcrumbJsonLd([{ name: 'About', path: '/about' }])]}
      />
      <Container className="py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1fr_320px]">
          <div>
            <SectionHeading as="h1" title="About" />
            <div className="max-w-article space-y-5 text-muted">
              <p>
                I studied computer science at COMSATS University and have been
                building software professionally since 2015. I started with
                small internal tools, moved through a healthcare product, a
                marketing group and several startups, and spent years as a
                freelancer helping founders get their first version out.
              </p>
              <p>
                Along the way I worked on more than a hundred projects, from
                social platforms and marketplaces to mobile apps and SaaS
                dashboards. The pattern was always the same: the engineering was
                only valuable when it solved a real problem for real users.
              </p>
              <p>
                That is why I started building my own products. Lingrix makes
                websites truly multilingual. BetterCPL helps advertisers get
                more leads from the same ad spend. Toolsify gives developers
                free tools that run in the browser. I write about how each one
                gets built.
              </p>
              <p>
                By day I am a lead full stack engineer. The rest of the time I
                am working on the ventures above.
              </p>
            </div>

            <h2 className="mt-14 font-display text-3xl font-normal">
              How I work
            </h2>
            <ul className="mt-4 max-w-article list-disc space-y-2 pl-5 text-muted">
              <li>I keep learning, and I try new tools before recommending them.</li>
              <li>I over-communicate: short updates, clear next steps, no surprises.</li>
              <li>I like fast-moving projects where the scope can change and the deadline is real.</li>
              <li>I would rather ship a small thing that works than plan a big thing that does not.</li>
            </ul>
          </div>

          <aside className="space-y-4">
            <div className="relative overflow-hidden rounded-card">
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
                sizes="320px"
                className="relative h-auto w-full"
              />
            </div>
            <p className="text-sm text-muted">
              Remote, working with clients worldwide.
            </p>
            <ul className="space-y-1 text-sm">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <ExternalLink href={s.href}>{s.label}</ExternalLink>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">
                  {site.email}
                </a>
              </li>
            </ul>
          </aside>
        </div>

        <h2 className="mt-16 font-display text-3xl font-normal">Toolbox</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {skillGroups.map((g) => (
            <div key={g.group}>
              <h3 className="text-sm font-semibold">{g.group}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <Chip key={i}>{i}</Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
