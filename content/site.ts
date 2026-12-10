// Single place to edit site-wide copy, links and navigation.

export const SITE_URL = 'https://www.wasifjameel.com';

export const site = {
  name: 'Wasif Jameel',
  url: SITE_URL,
  email: 'wasif.jameel1@gmail.com',
  jobTitle: 'Full Stack Engineer & Founder',
  bio: 'Wasif Jameel is a full stack engineer and founder. He builds Lingrix, runs the landing page agency BetterCPL, and makes free developer tools at Toolsify.',
  // Placeholder: update whenever the focus changes.
  currently: 'Currently: shipping multilingual SEO features at Lingrix.',
  // Cal.com booking link placeholder (see TODO.md).
  bookingUrl: '' as string,
  // Path of the resume PDF in /public once supplied, e.g. '/wasif-jameel-resume.pdf'.
  resumePdf: '' as string,
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chwasifjameel' },
    { label: 'X', href: 'https://x.com/chwasifjameel' },
    { label: 'Instagram', href: 'https://instagram.com/chwasifjameel' },
  ],
  nav: [
    { label: 'Ventures', href: '/ventures' },
    { label: 'Writing', href: '/writing' },
    { label: 'About', href: '/about' },
    { label: 'Resume', href: '/resume' },
  ],
  hero: {
    // Option A is live. Options B and C are kept here for Wasif to choose from.
    headline: 'I build software products, and help others build theirs.',
    sub: "Engineer and founder. I'm building Lingrix, running BetterCPL, and shipping free tools at Toolsify.",
    // B: "Engineer by trade. Builder by habit." /
    //    "8+ years shipping production software. Now building my own: a SaaS, an agency and a set of free tools."
    // C: "Shipping products in public." /
    //    "Full stack engineer behind Lingrix, BetterCPL and Toolsify."
  },
  proof: [
    { value: '8+', label: 'years shipping software' },
    { value: '100+', label: 'projects delivered' },
    { value: '20', label: 'startups worked with' },
    { value: '1M+', label: 'users served by systems I built' },
  ],
  whatIDo: [
    {
      title: 'Build products',
      body: 'SaaS from idea to paying users.',
    },
    {
      title: 'Fix funnels',
      body: 'Landing pages and conversion optimization through BetterCPL.',
    },
    {
      title: 'Engineer systems',
      body: 'Full stack work in Node, React and Next.js, on AWS and Docker.',
    },
  ],
};

export const clientLogos: { name: string; src: string; onDark?: boolean }[] = [
  { name: 'Intermedia Marketing', src: '/intermedia-marketing.png' },
  { name: 'Smart Tipz', src: '/smart-tipz-logo.png' },
  { name: 'Windswept', src: '/windswept.png' },
  { name: 'Crowdbotics', src: '/crowdbotics.png' },
  { name: '2Marketing', src: '/2marketing.png' },
  { name: 'The Gulf Academy', src: '/gulf-academy.png' },
  { name: 'Happy Credit', src: '/happy-credit.webp', onDark: true },
];

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === '/' ? '' : path}`;
}
