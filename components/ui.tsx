import Link from 'next/link';
import { AnchorHTMLAttributes, ReactNode } from 'react';
import { track, withUtm } from '../lib/analytics';

export function Container({
  children,
  className = '',
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 ${
        narrow ? 'max-w-article' : 'max-w-content'
      } ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  children,
  id,
  className = '',
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  title,
  intro,
  as: Tag = 'h2',
}: {
  title: string;
  intro?: string;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <Tag className="font-display text-3xl font-normal leading-tight md:text-[2rem]">
        {title}
      </Tag>
      {intro && <p className="mt-3 text-muted">{intro}</p>}
    </div>
  );
}

const base =
  'inline-flex items-center justify-center gap-1.5 rounded-lg px-5 py-2.5 text-[15px] font-medium transition-colors';
const variants = {
  primary: 'bg-accent text-accent-fg hover:opacity-90',
  secondary: 'border border-line bg-surface text-fg hover:border-accent',
  ghost: 'text-fg hover:text-accent',
};
export type ButtonVariant = keyof typeof variants;

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

type ExtProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string;
  variant?: ButtonVariant | 'text';
  // When set, UTM params are added and an outbound_click event is tracked.
  campaign?: string;
  venture?: string;
};

export function ExternalLink({
  href,
  variant = 'text',
  campaign,
  venture,
  children,
  className = '',
  ...rest
}: ExtProps) {
  const finalHref = campaign ? withUtm(href, campaign) : href;
  const cls =
    variant === 'text'
      ? 'text-accent underline underline-offset-4 hover:opacity-80'
      : `${base} ${variants[variant]}`;
  return (
    // noreferrer is omitted on purpose so the ventures can see this site as a referrer.
    // eslint-disable-next-line react/jsx-no-target-blank
    <a
      href={finalHref}
      target="_blank"
      rel="noopener"
      className={`${cls} ${className}`}
      onClick={() =>
        track('outbound_click', {
          venture: venture ?? href,
          page: campaign,
          url: href,
        })
      }
      {...rest}>
      {children}
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'accent';
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        tone === 'accent'
          ? 'border-accent text-accent'
          : 'border-line text-muted'
      }`}>
      {children}
    </span>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-muted">
      {children}
    </span>
  );
}

export function Card({
  children,
  className = '',
  brand,
}: {
  children: ReactNode;
  className?: string;
  brand?: string;
}) {
  return (
    <div
      className={`rounded-card border border-line bg-surface p-6 ${className}`}
      style={brand ? { borderTop: `3px solid ${brand}` } : undefined}>
      {children}
    </div>
  );
}
