import React, { useState } from 'react';
import { newsletterSchema } from '../lib/validators';
import { postFormJson } from '../lib/formSubmit';
import { useToast } from '../context/ToastContext';
import { Button } from './Button';

export function NewsletterForm() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const parsed = newsletterSchema.safeParse({ email, honeypot });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await postFormJson('/api/newsletter', parsed.data);
      setSubscribed(true);
      showToast({ title: 'Subscribed', description: data.message, variant: 'success' });
      setEmail('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Subscription failed.';
      setError(msg);
      showToast({ title: 'Subscription error', description: msg, variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  }

  if (subscribed) {
    return (
      <p className="inline-block rounded-full bg-brand-700 px-5 py-3 text-sm font-medium text-white">
        Thank you for subscribing to KICCHI CARE updates.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto" noValidate>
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
      <div className="flex flex-col sm:flex-row gap-3">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'newsletter-email-error' : undefined}
          placeholder="Enter your email address"
          className="flex-1 px-4 py-3 rounded-full bg-white border border-brand-900/20 text-ink-900 placeholder:text-ink-500 text-base min-h-[44px]"
        />
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? 'Subscribing…' : 'Subscribe'}
        </Button>
      </div>
      {error && (
        <p id="newsletter-email-error" role="alert" className="mt-2 text-sm text-clay-600 font-medium">
          {error}
        </p>
      )}
    </form>
  );
}
