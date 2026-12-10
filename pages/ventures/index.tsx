import Link from 'next/link';
import Seo from '../../components/seo';
import { Container, SectionHeading } from '../../components/ui';
import { BrowserFrame, VentureCard } from '../../components/parts';
import { ventures } from '../../content/ventures';
import { breadcrumbJsonLd } from '../../lib/jsonld';

export default function Ventures() {
  return (
    <>
      <Seo
        title="Ventures — Lingrix, BetterCPL and Toolsify | Wasif Jameel"
        description="Things Wasif Jameel has built and runs: Lingrix (AI website translation), BetterCPL (landing page optimization) and Toolsify (free developer tools)."
        path="/ventures"
        jsonLd={[breadcrumbJsonLd([{ name: 'Ventures', path: '/ventures' }])]}
      />
      <Container className="py-16 md:py-24">
        <SectionHeading
          as="h1"
          title="Ventures"
          intro="Things I've built and run, alongside my day job as a lead engineer."
        />
        <div className="space-y-8">
          {[...ventures]
            .sort((a, b) => a.order - b.order)
            .map((v) => (
              <div key={v.slug} className="grid gap-6 md:grid-cols-2">
                <VentureCard v={v} large page="ventures" />
                <BrowserFrame label={v.name} />
              </div>
            ))}
        </div>
        <p className="mt-12 text-muted">
          Looking for client work?{' '}
          <Link href="/resume#projects" className="text-accent">
            See past client products →
          </Link>
        </p>
      </Container>
    </>
  );
}
