import Seo from '../components/seo';
import ContactForm from '../components/contact-form';
import { Container, ExternalLink, SectionHeading } from '../components/ui';
import { site } from '../content/site';
import { breadcrumbJsonLd } from '../lib/jsonld';

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact | Wasif Jameel"
        description="Get in touch with Wasif Jameel about a product idea, a landing page that isn't converting, or a role."
        path="/contact"
        jsonLd={[breadcrumbJsonLd([{ name: 'Contact', path: '/contact' }])]}
      />
      <Container className="py-16 md:py-24">
        <SectionHeading
          as="h1"
          title="Contact"
          intro="Whether it's a product idea, a landing page that isn't converting, or a role, I'm happy to hear about it."
        />
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr]">
          <ContactForm />
          <aside className="space-y-6 text-[15px]">
            <div>
              <p className="font-semibold">Email</p>
              <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">
                {site.email}
              </a>
            </div>
            {site.bookingUrl && (
              <div>
                <p className="font-semibold">Book a call</p>
                <ExternalLink href={site.bookingUrl}>Pick a time</ExternalLink>
              </div>
            )}
            <div>
              <p className="font-semibold">Elsewhere</p>
              <ul className="mt-1 space-y-1">
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <ExternalLink href={s.href}>{s.label}</ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
