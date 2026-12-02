import React, { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { partnerSchema } from '../lib/validators';
import { buildMailtoHref, postFormJson } from '../lib/formSubmit';
import { siteConfig } from '../content/siteConfig';
import { useToast } from '../context/ToastContext';
import { Button } from './Button';

export function PartnerForm() {
  const { showToast } = useToast();
  const [organisationName, setOrganisationName] = useState('');
  const [organisationType, setOrganisationType] = useState<
    'Church / Faith Group' | 'School' | 'NGO / CBO' | 'Business' | 'Government / Health'
  >('Church / Faith Group');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [partnershipInterest, setPartnershipInterest] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFallbackMailto(null);

    const parsed = partnerSchema.safeParse({
      organisationName,
      organisationType,
      contactPerson,
      email,
      phone,
      partnershipInterest,
      honeypot,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Please complete all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await postFormJson('/api/partner', parsed.data);
      setSubmitted(true);
      showToast({ title: 'Partnership inquiry sent', description: data.message, variant: 'success' });
      setOrganisationName('');
      setContactPerson('');
      setEmail('');
      setPhone('');
      setPartnershipInterest('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Submission failed.';
      setError(msg);
      setFallbackMailto(
        buildMailtoHref(
          siteConfig.email,
          `[KICCHI-Care Partnership] ${parsed.data.organisationName}`,
          [
            `Organisation: ${parsed.data.organisationName}`,
            `Type: ${parsed.data.organisationType}`,
            `Contact Person: ${parsed.data.contactPerson}`,
            `Email: ${parsed.data.email}`,
            `Phone: ${parsed.data.phone}`,
            '',
            `Partnership Interest:`,
            parsed.data.partnershipInterest,
          ]
        )
      );
      showToast({ title: 'Could not send inquiry', description: msg, variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-brand-50 border border-brand-500/30 rounded-2xl p-6 text-brand-900">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h4 className="text-xl font-semibold">Partnership inquiry received</h4>
            <p className="mt-1 text-sm text-ink-700 leading-relaxed">
              Thank you for standing with children and families in Kisii County. Our Executive Committee secretariat will follow up shortly.
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={() => setSubmitted(false)}
            >
              Submit another inquiry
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
          <label htmlFor="partner-org" className="block text-xs font-semibold text-ink-700 mb-1.5">
            Organisation name
          </label>
          <input
            id="partner-org"
            type="text"
            required
            value={organisationName}
            onChange={(e) => setOrganisationName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          />
        </div>
        <div>
          <label htmlFor="partner-type" className="block text-xs font-semibold text-ink-700 mb-1.5">
            Organisation type
          </label>
          <select
            id="partner-type"
            value={organisationType}
            onChange={(e) =>
              setOrganisationType(
                e.target.value as
                  | 'Church / Faith Group'
                  | 'School'
                  | 'NGO / CBO'
                  | 'Business'
                  | 'Government / Health'
              )
            }
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          >
            <option value="Church / Faith Group">Church / Faith Group</option>
            <option value="School">School</option>
            <option value="NGO / CBO">NGO / CBO</option>
            <option value="Business">Business</option>
            <option value="Government / Health">Government / Health</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="partner-person" className="block text-xs font-semibold text-ink-700 mb-1.5">
            Contact person
          </label>
          <input
            id="partner-person"
            type="text"
            required
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          />
        </div>
        <div>
          <label htmlFor="partner-email" className="block text-xs font-semibold text-ink-700 mb-1.5">
            Email address
          </label>
          <input
            id="partner-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          />
        </div>
        <div>
          <label htmlFor="partner-phone" className="block text-xs font-semibold text-ink-700 mb-1.5">
            Phone number
          </label>
          <input
            id="partner-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="partner-interest" className="block text-xs font-semibold text-ink-700 mb-1.5">
          How would your organisation like to collaborate?
        </label>
        <textarea
          id="partner-interest"
          rows={4}
          required
          value={partnershipInterest}
          onChange={(e) => setPartnershipInterest(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900"
        />
      </div>

      {error && (
        <div role="alert" className="rounded-xl bg-clay-100 border border-danger/25 p-3.5 space-y-2">
          <p className="text-sm text-danger font-medium">{error}</p>
          {fallbackMailto && (
            <a
              href={fallbackMailto}
              className="inline-flex items-center gap-2 text-xs font-semibold text-brand-700 hover:underline underline-offset-4"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Send partnership inquiry via your email app ({siteConfig.email})</span>
            </a>
          )}
        </div>
      )}

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? 'Submitting…' : 'Submit partnership inquiry'}
      </Button>
    </form>
  );
}
