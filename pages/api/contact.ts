import type { NextApiRequest, NextApiResponse } from 'next';

// Env vars (see TODO.md):
//   CONTACT_TO_EMAIL        where messages are delivered
//   CONTACT_FROM_EMAIL      verified sender address in Resend
//   RESEND_API_KEY          https://resend.com API key
//   TURNSTILE_SECRET_KEY    optional; enables Cloudflare Turnstile verification

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = (req.body || {}) as Record<string, string>;

  // Honeypot filled in: pretend success so bots learn nothing.
  if (body.company) return res.status(200).json({ ok: true });

  const name = String(body.name || '').trim().slice(0, 120);
  const email = String(body.email || '').trim().slice(0, 200);
  const topic = String(body.topic || '').trim().slice(0, 80);
  const message = String(body.message || '').trim().slice(0, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res
      .status(400)
      .json({ error: 'Please fill in your name, a valid email and a message.' });
  }

  if (process.env.TURNSTILE_SECRET_KEY) {
    const token = body['cf-turnstile-response'];
    const check = token
      ? await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
          method: 'POST',
          body: new URLSearchParams({
            secret: process.env.TURNSTILE_SECRET_KEY,
            response: token,
          }),
        })
          .then((r) => r.json())
          .catch(() => ({ success: false }))
      : { success: false };
    if (!check.success) {
      return res.status(400).json({ error: 'Spam check failed. Please try again.' });
    }
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return res.status(503).json({
      error:
        'The form is not set up yet. Please email wasif.jameel1@gmail.com directly.',
    });
  }

  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `[wasifjameel.com] ${topic || 'New message'} from ${name}`,
      html: `<p><b>${esc(name)}</b> (${esc(email)})</p><p><i>${esc(topic)}</i></p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
    }),
  }).catch(() => null);

  if (!sent || !sent.ok) {
    return res
      .status(502)
      .json({ error: 'Could not send your message. Please email me directly.' });
  }
  return res.status(200).json({ ok: true });
}
