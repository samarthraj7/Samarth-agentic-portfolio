/**
 * The reach-out form. Posts to /api/contact, which emails me.
 *
 * If the deployment has no email service configured, or the send fails, the
 * form hands back a mailto link with everything already typed in it — a note
 * written here should never be lost to a misconfigured API key.
 */
import { useState } from 'react';
import { Display, Meta } from './editorial';
import { LINKS } from '../data/profile';

const EMPTY = { name: '', email: '', context: '', message: '', website: '' };

function mailtoFallback({ name, email, context, message }) {
  const subject = `Portfolio note from ${name}${context ? ` — ${context}` : ''}`;
  const body = `From: ${name} <${email}>\n${context ? `About: ${context}\n` : ''}\n${message}`;
  return `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState('idle'); // idle · sending · sent · error
  const [error, setError] = useState(null);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (state === 'sending') return;

    setState('sending');
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setState('sent');
        setForm(EMPTY);
        return;
      }

      setState('error');
      setError({
        message: data.message || 'That did not go through.',
        offerMailto: data.error !== 'invalid',
      });
    } catch {
      setState('error');
      setError({ message: 'Could not reach the server.', offerMailto: true });
    }
  };

  if (state === 'sent') {
    return (
      <div className="form-done">
        <Meta tone="ember">Sent</Meta>
        <Display size="subtitle" as="p" style={{ marginTop: 10 }}>
          Thank you — that landed in my inbox.
        </Display>
        <p className="t-small tone-muted" style={{ margin: '8px 0 0' }}>
          I read everything and reply to anything that is not a pitch for SEO services.
        </p>
        <button className="btn ghost small" style={{ marginTop: 20 }} onClick={() => setState('idle')}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="form-row">
        <label className="field">
          <Meta as="span">Your name</Meta>
          <input
            type="text"
            value={form.name}
            onChange={set('name')}
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Who is writing"
          />
        </label>

        <label className="field">
          <Meta as="span">Email</Meta>
          <input
            type="email"
            value={form.email}
            onChange={set('email')}
            required
            maxLength={200}
            autoComplete="email"
            placeholder="Where I should reply"
          />
        </label>
      </div>

      <label className="field">
        <Meta as="span">What is this about</Meta>
        <input
          type="text"
          value={form.context}
          onChange={set('context')}
          maxLength={200}
          placeholder="A role, a collaboration, a question — optional"
        />
      </label>

      <label className="field">
        <Meta as="span">Message</Meta>
        <textarea
          value={form.message}
          onChange={set('message')}
          required
          rows={5}
          maxLength={4000}
          placeholder="Tell me what you have in mind."
        />
      </label>

      {/* Hidden from people, irresistible to bots. */}
      <input
        className="trap"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={form.website}
        onChange={set('website')}
        aria-hidden="true"
      />

      <div className="form-foot">
        <button className="btn ember" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send it'}
        </button>
        <p className="t-small tone-muted" style={{ margin: 0 }}>
          Goes straight to {LINKS.email}.
        </p>
      </div>

      {error && (
        <div className="form-error">
          <Meta tone="ember">Not sent</Meta>
          <p className="t-small" style={{ margin: '6px 0 0' }}>
            {error.message}
            {error.offerMailto && (
              <>
                {' '}
                <a href={mailtoFallback(form)}>Send it by email instead ↗</a>
              </>
            )}
          </p>
        </div>
      )}
    </form>
  );
}
