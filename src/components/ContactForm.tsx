import React, { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { contactSchema } from '../lib/validators';
import { buildMailtoHref, postFormJson } from '../lib/formSubmit';
import { siteConfig } from '../content/siteConfig';
import { useToast } from '../context/ToastContext';
import { Button } from './Button';

export function ContactForm() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setFallbackMailto(null);

    const parsed = contactSchema.safeParse({ name, email, phone, subject, message, honeypot });
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      const mapped: Record<string, string> = {};
      for (const [key, errs] of Object.entries(flattened)) {
        if (errs && errs[0]) mapped[key] = errs[0];
      }
      setFieldErrors(mapped);
      setError(parsed.error.issues[0]?.message || 'Please check the highlighted fields.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await postFormJson('/api/contact', parsed.data);
      setSubmitted(true);
      showToast({ title: 'Message sent', description: data.message, variant: 'success' });
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.';
      setError(msg);
      setFallbackMailto(
        buildMailtoHref(siteConfig.email, `[KICCHI CARE Contact] ${parsed.data.subject}`, [
          `Name: ${parsed.data.name}`,
          `Email: ${parsed.data.email}`,
          `Phone: ${parsed.data.phone || 'Not provided'}`,
          '',
          parsed.data.message,
        ])
      );
      showToast({ title: 'Message not sent', description: msg, variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-sand-100 border border-brand-900/15 rounded-2xl p-6 text-brand-900">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-medium">Thank you for reaching out</h3>
            <p className="mt-1 text-sm text-ink-700 leading-relaxed">
              Your inquiry has been received by the KICCHI CARE office in Kisii Central. We aim to respond within two working days.
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={() => setSubmitted(false)}
            >
              Send another message
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-ink-700 mb-1.5">
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) setFieldErrors((cur) => ({ ...cur, name: '' }));
            }}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
          />
          {fieldErrors.name && (
            <p id="contact-name-error" className="mt-1 text-sm text-danger">
              {fieldErrors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-ink-700 mb-1.5">
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((cur) => ({ ...cur, email: '' }));
            }}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
          />
          {fieldErrors.email && (
            <p id="contact-email-error" className="mt-1 text-sm text-danger">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-ink-700 mb-1.5">
            Phone number (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
          />
        </div>
        <div>
          <label htmlFor="contact-subject" className="block text-sm font-semibold text-ink-700 mb-1.5">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (fieldErrors.subject) setFieldErrors((cur) => ({ ...cur, subject: '' }));
            }}
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
          />
          {fieldErrors.subject && (
            <p id="contact-subject-error" className="mt-1 text-sm text-danger">
              {fieldErrors.subject}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-ink-700 mb-1.5">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) setFieldErrors((cur) => ({ ...cur, message: '' }));
          }}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
          className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900"
        />
        {fieldErrors.message && (
          <p id="contact-message-error" className="mt-1 text-sm text-danger">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {error && (
        <div role="alert" className="rounded-xl bg-clay-100 border border-danger/25 p-3.5 space-y-2">
          <p className="text-sm text-danger font-medium">{error}</p>
          {fallbackMailto && (
            <a
              href={fallbackMailto}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline underline-offset-4"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send this message via your email app ({siteConfig.email})</span>
            </a>
          )}
        </div>
      )}

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  );
}
