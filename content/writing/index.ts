import { ComponentType } from 'react';
import LingrixBody from './lingrix-founder-story';
import ToolsifyBody from './how-we-built-toolsify';
import BetterCplBody from './the-story-behind-bettercpl';
import RedTrackBody, {
  faq as redTrackFaq,
} from './redtrack-developer-for-media-buyers';

import SpoonboardBody, {
  faq as spoonboardFaq,
} from './spoonboard-software-for-private-chefs';

export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  date: string; // ISO
  excerpt: string;
  tags: string[];
  readingTime: number; // minutes
  venture?: string; // venture slug
  // Optional canonical. Defaults to the page's own URL.
  canonical?: string;
  faq?: { q: string; a: string }[];
  Body: ComponentType;
};

export const posts: Post[] = [
  {
    slug: 'spoonboard-software-for-private-chefs',
    title: 'Spoonboard: Business Software for Independent Private Chefs',
    seoTitle: 'Spoonboard: Software for Private Chefs',
    date: '2026-12-24',
    excerpt:
      'Inquiries, diner preferences, agreements and events in one place: a look at Spoonboard, one-time purchase software for independent private chefs.',
    tags: ['Spotlight'],
    readingTime: 2,
    faq: spoonboardFaq,
    Body: SpoonboardBody,
  },
  {
    slug: 'redtrack-developer-for-media-buyers',
    title:
      'Hiring a RedTrack Developer: Custom Integrations, Postbacks and Server-Side Tracking for Media Buyers',
    seoTitle: 'RedTrack Developer for Hire: Custom Integrations',
    date: '2026-12-21',
    excerpt:
      'What a RedTrack developer actually does, where tracking setups break, and how to tell if you need one. From almost ten years of building performance marketing software.',
    tags: ['Media buying', 'Engineering'],
    readingTime: 5,
    venture: 'bettercpl',
    faq: redTrackFaq,
    Body: RedTrackBody,
  },
  {
    slug: 'the-story-behind-bettercpl',
    title: 'Same Ad Spend, More Leads: The Story Behind BetterCPL',
    seoTitle: 'BetterCPL: Same Ad Spend, More Leads – The Story Behind Better CPL',
    date: '2026-11-24',
    excerpt:
      'Why lowering cost per lead is usually a landing page problem, and how rebuilding the page and proving the lift with an A/B test beats chasing cheaper clicks.',
    tags: ['Lead gen'],
    readingTime: 2,
    venture: 'bettercpl',
    Body: BetterCplBody,
  },
  {
    slug: 'how-we-built-toolsify',
    title: 'How We Built Toolsify: Free Developer Tools for the Small Tedious Tasks',
    seoTitle:
      'How We Built Toolsify – Free Developer Tools for Small Tedious Tasks',
    date: '2026-03-11',
    excerpt:
      'Why we built a free collection of developer tools that run in your browser: formatters, encoders, converters and validators that never send your data anywhere.',
    tags: ['Founder story', 'Engineering'],
    readingTime: 3,
    venture: 'toolsify',
    Body: ToolsifyBody,
  },
  {
    slug: 'lingrix-founder-story',
    title:
      'How We Built Lingrix: An AI Website Translation Platform for Real Multilingual SEO',
    seoTitle:
      'How We Built Lingrix – AI Website Translation & Multilingual SEO',
    date: '2026-03-10',
    excerpt:
      'The founder story behind Lingrix: why translation is only half the problem, and how we turn any site into a fully localized, SEO-ready experience with no code changes.',
    tags: ['Founder story'],
    readingTime: 8,
    venture: 'lingrix',
    // Unchanged from the old page. Open question for Wasif: keep pointing at
    // lingrix.com or switch to this site (see TODO.md).
    canonical: 'https://lingrix.com/joruney-of-lingrix',
    Body: LingrixBody,
  },
];

export const sortedPosts = [...posts].sort((a, b) =>
  a.date < b.date ? 1 : -1
);

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
