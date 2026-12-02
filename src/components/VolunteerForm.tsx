import React, { useState } from 'react';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { volunteerSchema } from '../lib/validators';
import { buildMailtoHref, postFormJson } from '../lib/formSubmit';
import { siteConfig } from '../content/siteConfig';
import { useToast } from '../context/ToastContext';
import { Button } from './Button';

export function VolunteerForm() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [skills, setSkills] = useState('');
  const [availability, setAvailability] = useState('');
  const [motivation, setMotivation] = useState('');
  const [safeguardingAcknowledged, setSafeguardingAcknowledged] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFallbackMailto(null);

    const parsed = volunteerSchema.safeParse({
      name,
      phone,
      email,
      skills,
      availability,
      motivation,
      safeguardingAcknowledged,
      honeypot,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Please check the form fields.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await postFormJson('/api/volunteer', parsed.data);
      setSubmitted(true);
      showToast({ title: 'Application received', description: data.message, variant: 'success' });
      setName('');
      setPhone('');
      setEmail('');
      setSkills('');
      setAvailability('');
      setMotivation('');
      setSafeguardingAcknowledged(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Submission failed.';
      setError(msg);
      setFallbackMailto(
        buildMailtoHref(
          siteConfig.email,
          `[KICCHI-Care Volunteer Application] ${parsed.data.name}`,
          [
            `Applicant: ${parsed.data.name}`,
            `Phone: ${parsed.data.phone}`,
            `Email: ${parsed.data.email}`,
            `Availability: ${parsed.data.availability}`,
            `Safeguarding Vetting Acknowledged: Yes`,
            '',
            `Skills: ${parsed.data.skills}`,
            '',
            `Motivation:`,
            parsed.data.motivation,
          ]
        )
      );
      showToast({ title: 'Could not submit application', description: msg, variant: 'error' });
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
            <h4 className="text-xl font-semibold">Volunteer application submitted</h4>
            <p className="mt-1 text-sm text-ink-700 leading-relaxed">
              Thank you for offering your time. Our coordinator will contact you regarding reference checks, safeguarding orientation, and upcoming training dates.
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={() => setSubmitted(false)}
            >
              Submit another application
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

      <div className="rounded-xl bg-brand-50 border border-brand-900/10 p-4 flex items-start gap-3 text-sm text-ink-700">
        <ShieldCheck className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <span className="font-semibold text-ink-900">Safeguarding requirement: </span>
          All volunteers must complete background vetting, reference verification, safeguarding orientation, and child-protection training before working with children.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="vol-name" className="block text-xs font-semibold text-ink-700 mb-1.5">
            Full name
          </label>
          <input
            id="vol-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          />
        </div>
        <div>
          <label htmlFor="vol-phone" className="block text-xs font-semibold text-ink-700 mb-1.5">
            Phone number
          </label>
          <input
            id="vol-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          />
        </div>
        <div>
          <label htmlFor="vol-email" className="block text-xs font-semibold text-ink-700 mb-1.5">
            Email address
          </label>
          <input
            id="vol-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="vol-skills" className="block text-xs font-semibold text-ink-700 mb-1.5">
            Skills &amp; experience
          </label>
          <input
            id="vol-skills"
            type="text"
            required
            placeholder="e.g. Teaching, counselling, administration, ICT"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          />
        </div>
        <div>
          <label htmlFor="vol-availability" className="block text-xs font-semibold text-ink-700 mb-1.5">
            Availability
          </label>
          <input
            id="vol-availability"
            type="text"
            required
            placeholder="e.g. Saturdays, weekday mornings"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="vol-motivation" className="block text-xs font-semibold text-ink-700 mb-1.5">
          Why would you like to volunteer with KICCHI-Care?
        </label>
        <textarea
          id="vol-motivation"
          rows={4}
          required
          value={motivation}
          onChange={(e) => setMotivation(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900"
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-ink-700 cursor-pointer">
        <input
          type="checkbox"
          checked={safeguardingAcknowledged}
          onChange={(e) => setSafeguardingAcknowledged(e.target.checked)}
          className="mt-1 w-4 h-4 accent-brand-600 rounded"
        />
        <span>
          I understand that vetting, reference checks, confidentiality, and child-protection training are mandatory before working with children.
        </span>
      </label>

      {error && (
        <div role="alert" className="rounded-xl bg-clay-100 border border-danger/25 p-3.5 space-y-2">
          <p className="text-sm text-danger font-medium">{error}</p>
          {fallbackMailto && (
            <a
              href={fallbackMailto}
              className="inline-flex items-center gap-2 text-xs font-semibold text-brand-700 hover:underline underline-offset-4"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Send application via your email app ({siteConfig.email})</span>
            </a>
          )}
        </div>
      )}

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? 'Submitting application…' : 'Apply to volunteer'}
      </Button>
    </form>
  );
}
