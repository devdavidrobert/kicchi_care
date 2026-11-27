import React, { useState } from 'react';
import { newsletterSchema } from '../lib/validators';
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
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Unable to subscribe.');
      }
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
      <p className="inline-block rounded-full bg-white/15 px-5 py-3 text-sm font-medium text-white">
        Thank you for subscribing to Kicchi-Care updates.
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
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          className="flex-1 px-4 py-3 rounded-full bg-white text-ink-900 placeholder:text-ink-500 text-sm min-h-[44px]"
        />
        <Button type="submit" variant="donate" disabled={submitting}>
          {submitting ? 'Subscribing…' : 'Subscribe'}
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-xs text-sun-100 font-medium">
          {error}
        </p>
      )}
    </form>
  );
}
