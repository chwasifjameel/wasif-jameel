import Script from 'next/script';
import { FormEvent, useState } from 'react';
import { track } from '../lib/analytics';
import { ExternalLink } from './ui';

const TOPICS = [
  'Product / SaaS idea',
  'Landing page / BetterCPL',
  'Job or contract',
  'Something else',
];
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const field =
  'mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-fg placeholder:text-muted';

export default function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle'
  );
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(form.entries())),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      track('contact_submit', { topic });
      setState('sent');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setState('error');
    }
  }

  if (state === 'sent') {
    return (
      <div
        role="status"
        className="rounded-card border border-line bg-surface p-6">
        <p className="text-lg font-semibold">Thanks, message sent.</p>
        <p className="mt-1 text-muted">I&apos;ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      {SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="lazyOnload"
        />
      )}
      <div>
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <input id="name" name="name" required maxLength={120} autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="topic" className="text-sm font-medium">
          What&apos;s this about?
        </label>
        <select
          id="topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={field}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {topic === 'Landing page / BetterCPL' && (
          <p className="mt-2 text-sm text-muted">
            For a free audit, the fastest route is{' '}
            <ExternalLink href="https://bettercpl.com/" campaign="contact" venture="bettercpl">
              bettercpl.com
            </ExternalLink>
            .
          </p>
        )}
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea id="message" name="message" required rows={6} maxLength={5000} className={field} />
      </div>

      {/* Honeypot: hidden from people, bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {SITE_KEY && <div className="cf-turnstile" data-sitekey={SITE_KEY} />}

      {state === 'error' && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={state === 'sending'}
        className="rounded-lg bg-accent px-6 py-2.5 font-medium text-accent-fg hover:opacity-90 disabled:opacity-60">
        {state === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
