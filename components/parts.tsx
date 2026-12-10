import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Venture } from '../content/ventures';
import { Post, formatDate } from '../content/writing';
import { clientLogos, site } from '../content/site';
import { Badge, Card, Chip, ExternalLink } from './ui';
import { ventures } from '../content/ventures';

export function VentureCard({
  v,
  large = false,
  page,
}: {
  v: Venture;
  large?: boolean;
  page: string;
}) {
  return (
    <Card brand={v.brand} className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold" style={{ color: 'inherit' }}>
          {v.name}
        </h3>
        <div className="flex gap-2">
          <Badge>{v.type}</Badge>
          {large && <Badge tone="accent">{v.status}</Badge>}
        </div>
      </div>
      <p className="mt-3 text-muted">{large ? v.description : v.card}</p>
      {large && v.stack.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {v.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-[15px]">
        <Link
          href={`/ventures/${v.slug}`}
          className="font-medium text-accent hover:opacity-80">
          Read the story
        </Link>
        <ExternalLink
          href={v.url}
          campaign={page}
          venture={v.slug}
          className="!no-underline hover:!opacity-80">
          Visit {v.host}
        </ExternalLink>
      </div>
    </Card>
  );
}

export function BrowserFrame({ label }: { label: string }) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
      </div>
      <div
        role="img"
        aria-label={`${label} screenshot placeholder`}
        className="flex aspect-[16/10] items-center justify-center bg-line/40 font-display text-3xl text-muted">
        {label}
      </div>
    </div>
  );
}

export function ArticleCard({ post }: { post: Post }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex flex-wrap gap-2">
        {post.tags.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-snug">
        <Link href={`/writing/${post.slug}`} className="hover:text-accent">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] text-muted">{post.excerpt}</p>
      <p className="mt-auto pt-5 text-sm text-muted">
        {formatDate(post.date)} · {post.readingTime} min read
      </p>
    </Card>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-4xl md:text-5xl">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}

export function LogoRow() {
  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-4">
      {clientLogos.map((l) => (
        <li
          key={l.name}
          className={`flex h-16 w-36 items-center justify-center rounded-lg px-3 ${
            l.onDark ? 'bg-neutral-800' : 'bg-white'
          }`}>
          <Image
            src={l.src}
            alt={l.name}
            width={120}
            height={48}
            className={`max-h-12 w-auto object-contain ${
              l.onDark ? '' : 'grayscale'
            }`}
          />
        </li>
      ))}
    </ul>
  );
}

export function TestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <figure className="flex h-full flex-col rounded-card border border-line bg-surface p-6">
      <blockquote className="font-display text-xl leading-snug">
        “{quote}”
      </blockquote>
      <figcaption className="mt-auto pt-5 text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-muted"> · {role}</span>
      </figcaption>
    </figure>
  );
}

export function AuthorBox() {
  return (
    <div className="flex items-start gap-4 rounded-card border border-line bg-surface p-5">
      <Image
        src="/wasif-jameel-hero-cutout.png"
        alt="Wasif Jameel"
        width={56}
        height={56}
        className="h-14 w-14 rounded-full object-cover object-top"
        style={{ background: 'color-mix(in srgb, var(--accent) 18%, transparent)' }}
      />
      <div>
        <p className="font-semibold">{site.name}</p>
        <p className="mt-1 text-sm text-muted">{site.bio}</p>
      </div>
    </div>
  );
}

export function RelatedVenture({ slug }: { slug?: string }) {
  const v = ventures.find((x) => x.slug === slug);
  if (!v) return null;
  return (
    <Card brand={v.brand}>
      <p className="text-sm text-muted">Related venture</p>
      <p className="mt-1 text-lg font-semibold">{v.name}</p>
      <p className="mt-1 text-muted">{v.pitch}</p>
      <div className="mt-4 flex gap-5 text-[15px]">
        <Link href={`/ventures/${v.slug}`} className="font-medium text-accent">
          About {v.name}
        </Link>
        <ExternalLink href={v.url} campaign="article" venture={v.slug}>
          Visit {v.host}
        </ExternalLink>
      </div>
    </Card>
  );
}

// Loads nothing from YouTube until the visitor clicks play.
export function YouTubeLite({ id, title }: { id: string; title: string }) {
  const [active, setActive] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-card border border-line bg-black">
      {active ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 flex h-full w-full items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
          />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl text-black">
            ▶
          </span>
        </button>
      )}
    </div>
  );
}
