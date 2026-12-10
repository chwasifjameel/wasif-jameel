import Link from 'next/link';
import { site } from '../content/site';
import { ventures } from '../content/ventures';
import { Container, ExternalLink } from './ui';

const Footer = () => {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm text-muted">{site.bio}</p>
        </div>
        <div>
          <p className="text-sm font-semibold">Site</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {[{ label: 'Home', href: '/' }, ...site.nav, { label: 'Contact', href: '/contact' }].map(
              (l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Ventures</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {ventures.map((v) => (
              <li key={v.slug}>
                <ExternalLink
                  href={v.url}
                  variant="text"
                  campaign="footer"
                  venture={v.slug}
                  className="!text-muted !no-underline hover:!text-accent">
                  {v.host}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Elsewhere</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {site.socials.map((s) => (
              <li key={s.href}>
                <ExternalLink
                  href={s.href}
                  className="!text-muted !no-underline hover:!text-accent">
                  {s.label}
                </ExternalLink>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-accent">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="border-t border-line py-6 text-sm text-muted">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </Container>
    </footer>
  );
};

export default Footer;
