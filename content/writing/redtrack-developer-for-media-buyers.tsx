import Link from 'next/link';

// Shared with the page's FAQPage structured data (see content/writing/index.ts).
export const faq = [
  {
    q: 'What does a RedTrack developer do?',
    a: 'A RedTrack developer handles the non-standard parts of tracking: custom traffic source configuration, server-to-server postbacks from your own checkout or CRM, Conversions API feedback to ad platforms such as Meta and TikTok, click ID persistence across multi-step funnels, and data pipelines that move RedTrack data into a warehouse or dashboard.',
  },
  {
    q: 'When do I need a developer instead of RedTrack templates?',
    a: 'You can usually rely on templates when your traffic source and affiliate network both have one and your funnel is a single landing page plus an offer. You need a developer when the traffic source has no template, you run your own checkout or CRM, reported conversions drift between RedTrack and the ad platform, or you are scaling spend and cannot risk silent tracking failures.',
  },
  {
    q: 'Why do my RedTrack conversions not match what Meta reports?',
    a: 'Common causes are a lost click ID, a postback missing the event type or revenue, duplicate events from sending both the pixel and the Conversions API without a shared event ID, and event names that are not mapped between RedTrack and the platform. Check the postback logs first, then the event ID deduplication.',
  },
  {
    q: 'Does RedTrack work behind Cloudflare?',
    a: 'RedTrack custom tracking domains need a correct CNAME record and a valid certificate. Sources disagree on proxying through Cloudflare, so test with the proxy off first, confirm clicks resolve, then enable it deliberately and re-test.',
  },
  {
    q: 'How do I get started with a RedTrack developer?',
    a: 'Describe your funnel and traffic sources through the contact page. I trace one click end to end, say plainly whether you need a developer, and scope the build, test and handover.',
  },
];

export default function Body() {
  return (
    <>
      <p>
        <strong>Short answer:</strong> a RedTrack developer is worth hiring when
        your setup is non-standard: a custom traffic source, your own checkout
        or CRM sending postbacks, or Conversions API feedback to ad platforms.
        For a standard template-based setup you can do it yourself.
      </p>
      <p>
        If you buy media at any real volume, your tracker (in my case{' '}
        <a href="https://www.redtrack.io/" target="_blank" rel="noopener">RedTrack</a>) is the source of
        truth. When RedTrack reports a conversion that the traffic source never
        sees, or a postback silently fails on a Friday night, you are optimizing
        on bad data and paying for it. I have spent almost ten years building
        and fixing the software behind performance marketing, and a large part
        of that is the unglamorous plumbing: click IDs, postbacks, server-side
        events and the integrations that tie a tracker to everything around it.
      </p>
      <p>
        This post is what I would want a media buyer to know before hiring a
        RedTrack developer: what the work actually involves, where setups
        usually break, and how to tell whether you need a developer at all.
      </p>

      <h2>What a RedTrack developer actually does</h2>
      <p>
        RedTrack ships templates for many traffic channels and affiliate
        networks (see its{' '}
        <a
          href="https://help.redtrack.io/knowledgebase/traffic-source-integration-status-2/"
          target="_blank" rel="noopener">
          list of API-integrated traffic channels
        </a>
        ), and for a standard setup you do not need a developer. You need
        one when the setup is not standard:
      </p>
      <ul>
        <li>
          <strong>Custom traffic sources.</strong> The channel is not in the
          template list, so someone has to map its tokens and postback
          parameters correctly.
        </li>
        <li>
          <strong>Server-to-server postbacks from your own stack.</strong> Your
          checkout, CRM or backend has to send the right click ID, revenue and
          event type back to the tracker, every time.
        </li>
        <li>
          <strong>Conversion API feedback.</strong> Sending conversions back to
          Meta, TikTok and others so their algorithms optimize on real results.
        </li>
        <li>
          <strong>Funnels with several steps or domains.</strong> The click ID
          has to survive a landing page, a quiz, a checkout and sometimes a
          third-party offer page.
        </li>
        <li>
          <strong>Data pipelines.</strong> Pulling RedTrack data into a
          warehouse or dashboard so reporting does not live in one tab.
        </li>
      </ul>

      <h2>How tracking works, in one minute</h2>
      <p>
        Every click gets a unique click ID. That ID travels with the visitor
        through your funnel. When a conversion happens, your backend or the
        affiliate network sends a postback containing that same ID, and the
        tracker matches the conversion to the original click, its campaign, its
        creative and its cost. Almost every tracking bug is the same story: the
        ID was lost, changed, or never sent.
      </p>

      <h2>Where setups usually break</h2>
      <h3>1. The click ID goes missing</h3>
      <p>
        A redirect, a form or a payment page drops the parameter and the
        conversion arrives with nothing to attach to. The fix is to carry the ID
        through every hop and to store it server-side as early as possible, not
        to hope it stays in the URL.
      </p>
      <h3>2. Postbacks fire but report the wrong thing</h3>
      <p>
        The postback URL needs the right macros for click ID, payout, currency
        and event type. Without an event type, refunds and chargebacks get
        counted like purchases. After any change, check the tracker's postback
        logs for a successful response and confirm the click ID matches a real
        click, instead of trusting that no error means it worked.
      </p>
      <h3>3. Duplicate or missing events on Meta</h3>
      <p>
        When you send events from both the browser pixel and the Conversions
        API, they must share the same event ID so Meta can deduplicate them.
        Check that the click parameter is captured on the landing URL, that the
        pixel ID and access token are valid, and that event names map correctly
        between the tracker and the platform. RedTrack documents this in its{' '}
        <a href="https://help.redtrack.io/knowledgebase/facebook-and-instagram/" target="_blank" rel="noopener">
          Meta help article
        </a>
        , and Meta explains the pixel plus Conversions API model in its{' '}
        <a
          href="https://developers.facebook.com/documentation/ads-commerce/conversions-api/guides/end-to-end-implementation"
          target="_blank" rel="noopener">
          Conversions API implementation guide
        </a>
        .
      </p>
      <h3>4. The tracking domain</h3>
      <p>
        A custom tracking domain (RedTrack's{' '}
        <a href="https://help.redtrack.io/knowledgebase/adding-custom-domain/" target="_blank" rel="noopener">
          setup guide
        </a>
        ) needs the right CNAME record and a working certificate. If you route it through Cloudflare, test with the proxy off
        first, then turn it on deliberately and watch that clicks still resolve.
        Vendor documentation and community advice disagree on proxying, so
        verify it on your own domain.
      </p>

      <h2>Do you need a developer?</h2>
      <p>
        You probably do not if your traffic source and network both have
        templates and your funnel is a single landing page and an offer. You
        probably do if any of these are true:
      </p>
      <ul>
        <li>Reported conversions in the tracker and the platform keep drifting apart.</li>
        <li>You run your own checkout, CRM or offer pages.</li>
        <li>You use a traffic source with no ready-made template.</li>
        <li>You are scaling spend and cannot afford a silent tracking failure.</li>
        <li>You want conversion feedback sent back to the ad platforms.</li>
      </ul>

      <h2>How I work on these projects</h2>
      <ol>
        <li>
          <strong>Audit.</strong> I trace one click end to end through your
          funnel and list every place the data can be lost.
        </li>
        <li>
          <strong>Build.</strong> Custom traffic source configuration,
          postbacks, server-side events and any glue code your stack needs.
        </li>
        <li>
          <strong>Test.</strong> Real test conversions, checked in the tracker
          logs and in the ad platform, before real budget goes through it.
        </li>
        <li>
          <strong>Hand over.</strong> A short written map of how data flows, so
          your team can maintain it without me.
        </li>
      </ol>
      <p>
        My background is full stack engineering. I have built tracking and
        attribution for marketing teams, run production systems at scale, and
        now build my own products, including{' '}
        <a href="https://bettercpl.com/" target="_blank" rel="noopener">BetterCPL</a> (
        <Link href="/ventures/bettercpl">read the story</Link>), an agency that
        lowers cost per lead by fixing landing pages. You can see the full history on my{' '}
        <Link href="/resume">resume</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      {faq.map((item) => (
        <div key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </div>
      ))}

      <h2>Need RedTrack set up properly?</h2>
      <p>
        If your tracking is unreliable, or you are about to scale and want it
        right first, tell me about your funnel and traffic sources on the{' '}
        <Link href="/contact">contact page</Link> and I will tell you plainly
        whether it needs a developer and what it would take.
      </p>
    </>
  );
}
