// One entry per venture. Adding a fourth venture = a new object here.

export type Venture = {
  slug: string;
  name: string;
  type: 'SaaS' | 'Agency' | 'Free tool';
  status: 'Live' | 'Early access' | 'Beta';
  url: string;
  host: string;
  role: string;
  pitch: string;
  card: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  howBuilt: string;
  audience: string;
  results: string;
  cta: string;
  storySlug: string;
  brand: string;
  order: number;
};

export const ventures: Venture[] = [
  {
    slug: 'lingrix',
    name: 'Lingrix',
    type: 'SaaS',
    status: 'Live',
    url: 'https://lingrix.com/',
    host: 'lingrix.com',
    role: 'Co-founder & engineer (one of three founders)',
    pitch: 'AI website translation and multilingual SEO, no code changes',
    card: 'Translate your website into any language in minutes, with multilingual SEO built in.',
    description:
      'Lingrix scans your website, generates context-aware translations, builds the multilingual SEO structure search engines expect, and delivers it all over a global CDN.',
    problem:
      'Localization projects drag on for months, workflows are manual and brittle, tone is inconsistent, and multilingual SEO is usually an afterthought. Teams translate the words but still end up with a site Google treats as single-language.',
    features: [
      'Site scanning that separates translatable content from brand names and code',
      'Context-aware translation with glossaries and brand rules',
      'Editable review before anything goes live',
      'Automatic hreflang, localized URLs, translated meta tags and per-language sitemaps',
      'Works with Shopify, WordPress, Webflow, Next.js and custom sites',
      'Delivered over a global CDN with caching',
    ],
    stack: [],
    howBuilt:
      'Lingrix is stack-agnostic by design. It scans the live site, translates with context, builds the SEO structure for each language, and serves the result through a CDN, so customers change no code on their side.',
    audience:
      'Marketing, content and product teams entering new markets, and dev teams who want to avoid a localization backlog.',
    results:
      'Live, and used on this very site to serve translated versions. Metrics will be published here as they are confirmed.',
    cta: 'Translate your site with Lingrix',
    storySlug: 'lingrix-founder-story',
    brand: '#0ea5e9',
    order: 1,
  },
  {
    slug: 'bettercpl',
    name: 'BetterCPL',
    type: 'Agency',
    status: 'Live',
    url: 'https://bettercpl.com/',
    host: 'bettercpl.com',
    role: 'Founder',
    pitch: 'Lower cost per lead by fixing the landing page, not the ads',
    card: 'Same ad spend, more leads. Landing pages rebuilt and A/B tested for lead-gen advertisers.',
    description:
      'BetterCPL rebuilds the landing pages of lead-gen advertisers, proves the lift with an A/B test, and keeps iterating to lower cost per lead.',
    problem:
      'Advertisers keep tuning ads while the page the click lands on stays slow, cluttered and mismatched to the ad. Cost per lead is a ratio, and the cheapest lever is usually conversion on the page.',
    features: [
      'Free landing page audit: message match, speed, form friction and trust signals',
      'A focused page rebuild for one offer and one action',
      'A/B test against the original page',
      'Ongoing iteration to keep lowering cost per lead',
      'A preview of the improved page before any commitment',
      'Niche playbooks for roofing, solar and mortgage',
    ],
    stack: [],
    howBuilt:
      'Every engagement follows the same loop: audit the current page, rebuild it, test the new version against the original with real traffic, then iterate on what wins.',
    audience: 'Businesses running paid traffic to lead forms.',
    results:
      'Live and taking clients. The first step, an audit and a preview of the improved page, is free.',
    cta: 'Get a free landing page audit',
    storySlug: 'the-story-behind-bettercpl',
    brand: '#16a34a',
    order: 2,
  },
  {
    slug: 'toolsify',
    name: 'Toolsify',
    type: 'Free tool',
    status: 'Live',
    url: 'https://toolsify.dev/',
    host: 'toolsify.dev',
    role: 'Co-founder (one of two)',
    pitch: 'Free developer tools that run locally in the browser',
    card: 'Free, private developer tools that run entirely in your browser.',
    description:
      'Toolsify is a free collection of formatters, converters, encoders and generators for the small tedious tasks developers repeat every day, running locally so your data stays on your machine.',
    problem:
      'Formatting JSON, converting HTML to Markdown or cleaning up text are tiny tasks, but hunting for a random site and pasting sensitive data into it adds up to constant context switching.',
    features: [
      'JSON beautifier and compare',
      'JSON to CSV, XML and YAML converters',
      'HTML to Markdown',
      'Encode and decode tools',
      'Test data generators',
      'AI text cleaner, theme generator and minifiers',
    ],
    stack: [],
    howBuilt:
      'Everything runs in the browser. There are no server round-trips for the tools themselves, so pasting an API payload or a config file never sends it anywhere.',
    audience: 'Developers doing quick data cleanup, including with sensitive data.',
    results:
      'Live and free. New tools are added regularly, and visitors can suggest what is missing.',
    cta: 'Try Toolsify free',
    storySlug: 'how-we-built-toolsify',
    brand: '#f59e0b',
    order: 3,
  },
];

export const getVenture = (slug: string) =>
  ventures.find((v) => v.slug === slug);
