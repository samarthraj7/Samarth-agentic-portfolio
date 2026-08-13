/**
 * The reach-out form. Delivers a note from the site to my inbox via Resend.
 *
 * Needs RESEND_API_KEY. Without it this returns `not_configured` and the form
 * falls back to opening the visitor's mail client with the message pre-filled,
 * so a note is never silently swallowed.
 */
export const config = { runtime: 'edge' };

const TO = process.env.CONTACT_TO || 'samarth.rajendra@usc.edu';
const FROM = process.env.RESEND_FROM || 'Portfolio <onboarding@resend.dev>';

const CORS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: CORS });

const clean = (v, max) =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';

const escapeHtml = (s) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

export default async function handler(req) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);

  let payload;
  try {
    payload = await req.json();
  } catch {
    return json({ error: 'bad_request', message: 'Expected JSON.' }, 400);
  }

  // Bots fill in every field they find, including the one hidden from people.
  if (clean(payload.website, 200)) return json({ ok: true });

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 200);
  const context = clean(payload.context, 200);
  const message = clean(payload.message, 4000);

  if (!name || !email || !message) {
    return json({ error: 'invalid', message: 'Name, email and a message are required.' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return json({ error: 'invalid', message: 'That email address does not look right.' }, 400);
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return json(
      { error: 'not_configured', message: 'Email delivery is not set up on this deployment yet.' },
      503
    );
  }

  const subject = `Portfolio note from ${name}${context ? ` — ${context}` : ''}`;
  const lines = [
    `From: ${name} <${email}>`,
    context ? `About: ${context}` : null,
    '',
    message,
  ].filter((l) => l !== null);

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject,
        text: lines.join('\n'),
        html: `<pre style="font:14px/1.6 ui-monospace,monospace;white-space:pre-wrap">${escapeHtml(
          lines.join('\n')
        )}</pre>`,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error('Resend rejected the send:', res.status, detail);
      return json({ error: 'send_failed', message: 'The email service refused that.' }, 502);
    }

    return json({ ok: true });
  } catch (err) {
    console.error('Contact send failed:', err);
    return json({ error: 'send_failed', message: 'Could not reach the email service.' }, 502);
  }
}
