# Placeholders and open questions

Everything below ships with a safe default. Replace these before or after launch.

## Needs an answer from Wasif (spec section 9)
- [ ] **Hero copy:** option A is live. Options B and C are in `content/site.ts`.
- [ ] **Years / proof numbers:** `content/site.ts` (`proof`) shows 8+ years, 100+ projects, 20 startups, 1M+ users. Confirm each.
- [ ] **Resume dates:** Intermedia (Feb 2018 – Nov 2022) overlaps CareCloud (Jun–Nov 2018) and Crowdbotics (Jul 2020 – Jan 2021). Part-time/contract, or a wrong date? (`content/resume.ts`)
- [ ] **Current employer:** BTLR is named for the two current roles, as on the old site. Remove if it shouldn't be public.
- [ ] **Lingrix story canonical:** still points to `https://lingrix.com/joruney-of-lingrix` (unchanged from the old page). Change `canonical` in `content/writing/index.ts` to the chosen original.
- [ ] **Co-founders:** unnamed on venture pages.
- [ ] **Venture status badges:** all set to "Live" in `content/ventures.ts`. Confirm.
- [ ] **Self-employed role:** listed as "Self-employed (freelance)", Jan 2016 – present. Rename or fold into BetterCPL?
- [ ] **Socials:** LinkedIn, X, Instagram. Add GitHub / YouTube in `content/site.ts` if wanted.

## Assets
- [ ] Venture logos and 2–4 real screenshots each (venture pages and `/ventures` use grey placeholder frames).
- [ ] New headshot (current photo reused).
- [ ] Resume PDF: put it in `public/` and set `resumePdf` in `content/site.ts` (the Download button is hidden until set).
- [ ] Per-page Open Graph images: one default (`public/og-default.png`) is used everywhere. Per-page generation needs a newer Next.js.

## Contact form (needs env vars, see `pages/api/contact.ts`)
- [ ] `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` to deliver messages. Until set the form shows "not set up yet, email me".
- [ ] Cloudflare Turnstile: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`. The honeypot is already active.
- [ ] Cal.com link: set `bookingUrl` in `content/site.ts`.

## Content to confirm
- [ ] Ventures: "stack" chips are empty (nothing confirmed). Fill `stack` per venture in `content/ventures.ts`.
- [ ] Ventures: "Results so far" are status notes. Add metrics when available.
- [ ] About page copy is a first draft built from the CV and stories. Edit to taste.
- [ ] "Currently" line in `content/site.ts`.

## Decisions made while building
- Stayed on the repo's Next 13 Pages Router (no framework upgrade). Content is in typed `.ts`/`.tsx` files, not MDX.
- Analytics: kept existing Google Analytics; outbound clicks and form submits are sent as GA events and venture links carry UTM params. Swap for Plausible/Umami if preferred.
- Fonts load from Google Fonts (not self-hosted via `next/font`).
- `sitemap.xml` and `rss.xml` are generated at request time from content (cached 1h); `robots.txt` is static.

## Resume update (Dec 2026 request)
- [ ] Jan 2025 – present (PSYfiers): confirm the tech stack (Node.js, React, Docker and Microservices were inferred from the rest) and add any metrics in `content/resume.ts`. Mission Future bullet says "multiple languages"; clarify whether that means programming or human languages.
