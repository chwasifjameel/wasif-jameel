const SITE = 'https://www.spoonboard.com/';

// Shared with the page's FAQPage structured data (see content/writing/index.ts).
export const faq = [
  {
    q: 'What is Spoonboard?',
    a: 'Spoonboard is business software for independent private chefs, built and operated by Faisal Hafeez. It covers client inquiries, client and diner records, agreements, events and calendar, services and pricing, and notes.',
  },
  {
    q: 'Is Spoonboard a subscription?',
    a: 'No. Spoonboard is a one-time purchase with a price agreed before work begins. There is no mandatory Spoonboard subscription. Hosting and other providers are paid directly, and later support is an optional paid service.',
  },
  {
    q: 'Do I need a new website to use it?',
    a: 'No. An existing website can link straight to the Spoonboard inquiry page. A complete chef website can also be included in the setup.',
  },
];

export default function Body() {
  return (
    <>
      <p>
        <strong>Short answer:</strong>{' '}
        <a href={SITE} target="_blank" rel="noopener">
          Spoonboard
        </a>{' '}
        is business software for independent private chefs. It keeps inquiries,
        client preferences, agreements and events in one place, and it is sold
        as a one-time purchase.
      </p>
      <p>
        I like software that picks one kind of person and solves their actual
        day. A private chef&apos;s craft is the dinner, but around every dinner
        sits a pile of admin: requests arriving by email, message and form,
        dietary needs buried in old threads, and an estimate, an agreement and a
        date all living in different places. That is the problem Spoonboard goes
        after, and I think it is good work worth pointing to.
      </p>

      <h2>From inquiry to confirmed event</h2>
      <ol>
        <li>
          <strong>Receive a request.</strong> Clients describe the occasion,
          guest count, service choice and dietary needs on your inquiry page.
        </li>
        <li>
          <strong>Review it.</strong> See the request and a preliminary estimate
          before deciding whether to take the job.
        </li>
        <li>
          <strong>Schedule it.</strong> Once arrangements are agreed, the event
          goes on the calendar.
        </li>
      </ol>

      <h2>What it keeps track of</h2>
      <ul>
        <li>Inquiries, their status and preliminary estimates.</li>
        <li>Client records and individual diner preferences.</li>
        <li>Draft agreements, earlier versions and related documents.</li>
        <li>Confirmed events, with calendar integration.</li>
        <li>Your own services, packages and prices.</li>
        <li>Notes and call logs.</li>
      </ul>
      <p>
        The diner records are the part I would highlight. When a client books
        again, you can check what each guest likes and needs to avoid before
        planning the menu, instead of searching old messages.
      </p>

      <h2>Set up in person, and yours to keep</h2>
      <p>
        Spoonboard is not a sign-up-and-figure-it-out product. Faisal Hafeez
        demonstrates it personally, agrees the scope and price with you, and
        sets it up around how your business runs. Your domain, hosting,
        database, service accounts and business records belong to you. The
        software itself stays proprietary, so the source code is not included.
      </p>

      <h2>Free tools for private chefs</h2>
      <p>
        Even if you are not ready for new software, two free tools are useful:
        the{' '}
        <a
          href="https://www.spoonboard.com/tools/ingredient-yield-calculator"
          target="_blank"
          rel="noopener">
          ingredient yield and trim calculator
        </a>
        , for working out how much to buy, and the{' '}
        <a
          href="https://www.spoonboard.com/tools/private-chef-proposal-generator"
          target="_blank"
          rel="noopener">
          private chef proposal generator
        </a>
        , which turns a menu and prices into a PDF proposal.
      </p>

      <h2>Frequently asked questions</h2>
      {faq.map((item) => (
        <div key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </div>
      ))}

      <p>
        If you cook private dinners for a living,{' '}
        <a href={SITE} target="_blank" rel="noopener">
          take a look at Spoonboard
        </a>{' '}
        and request a demo.
      </p>
    </>
  );
}
