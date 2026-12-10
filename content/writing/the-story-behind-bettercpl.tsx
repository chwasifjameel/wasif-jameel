const linkClass =
  'text-sky-600 underline decoration-sky-200 hover:text-sky-700';

export default function Body() {
  return (
    <>
          <header>
            <p className="mt-4 text-gray-600">
              Ask most advertisers how to lower their cost per lead and the
              answer is about the ads: new creative, new audiences, a different
              bidding strategy. Very few look at the page the click lands on.
              That gap is exactly what{' '}
              <a
                href="https://bettercpl.com/"
                className={linkClass}
                target="_blank"
                rel="noopener"
              >
                BetterCPL
              </a>{' '}
              is built around, and this is the story of the idea.
            </p>
          </header>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
              The pattern: paying more for the same leads
            </h2>
            <p className="mt-4 text-gray-600">
              A roofing company, a solar installer, a mortgage broker. Different
              businesses, same story. The ad account is tuned, the budget is
              healthy, and the cost per lead still creeps up month after month.
              The team keeps adjusting what happens before the click, because
              that is the part the ad platform gives them dashboards for.
            </p>
            <p className="mt-4 text-gray-600">
              Meanwhile the landing page is the same one that was built years
              ago. Slow on mobile, a form asking too much, a headline that
              doesn&apos;t match the ad that sent the visitor. Every one of
              those problems quietly turns paid clicks into people who leave.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
              The insight: CPL is a ratio
            </h2>
            <p className="mt-4 text-gray-600">
              Cost per lead is simply spend divided by leads. You can shrink it
              by making clicks cheaper, or by getting more leads out of the
              clicks you already pay for. The first lever gets harder every
              year as auctions get more competitive. The second is almost
              always under-used.
            </p>
            <p className="mt-4 text-gray-600">
              If a page converts a little better, the same budget produces more
              leads and the CPL falls, with no change to targeting at all. That
              is the whole promise: same ad spend, more leads.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
              The approach: rebuild, then prove it
            </h2>
            <p className="mt-4 text-gray-600">
              Opinions about design are cheap, so the approach is built to
              avoid relying on them:
            </p>
            <ol className="mt-4 list-decimal space-y-3 pl-6 text-gray-600">
              <li>
                <strong>Audit the current page.</strong> Find where visitors
                drop off and why: message match, load time, form friction,
                trust signals.
              </li>
              <li>
                <strong>Rebuild the landing page.</strong> A focused page for
                one offer and one action, designed for the traffic that
                actually arrives.
              </li>
              <li>
                <strong>A/B test it against the original.</strong> The new page
                has to earn its place with real visitors, not a mockup
                review.
              </li>
              <li>
                <strong>Keep iterating.</strong> A winning test is the start.
                Each round chips away at cost per lead.
              </li>
            </ol>
            <p className="mt-4 text-gray-600">
              The first step is free: BetterCPL offers an audit and a preview
              of the improved page before anything is committed, so the
              decision is based on something concrete.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
              Why start with niches
            </h2>
            <p className="mt-4 text-gray-600">
              Lead-gen pages for roofing, solar and mortgage each have their own
              visitor worries, objections and regulations. A page that works
              for one doesn&apos;t transfer cleanly to another, so BetterCPL
              keeps dedicated approaches per niche rather than one generic
              template.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
              Takeaway
            </h2>
            <p className="mt-4 text-gray-600">
              Before you renegotiate with your ad platform or rewrite another
              round of ad copy, look at the page. If you run paid traffic to a
              lead form and want to see what a better one could do for your
              cost per lead, take a look at{' '}
              <a
                href="https://bettercpl.com/"
                className={linkClass}
                target="_blank"
                rel="noopener"
              >
                BetterCPL
              </a>{' '}
              and ask for the free audit.
            </p>
          </section>
        </>
  );
}
