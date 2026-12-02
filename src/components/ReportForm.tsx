import React, { useState } from 'react';
import { CheckCircle2, Lock, Mail } from 'lucide-react';
import { reportSchema } from '../lib/validators';
import { buildMailtoHref, postFormJson } from '../lib/formSubmit';
import { siteConfig } from '../content/siteConfig';
import { useToast } from '../context/ToastContext';
import { Button } from './Button';

export function ReportForm() {
  const { showToast } = useToast();
  const [whatHappened, setWhatHappened] = useState('');
  const [location, setLocation] = useState('');
  const [urgency, setUrgency] = useState<
    'Immediate danger / urgent' | 'Needs prompt follow-up (24–48 hrs)' | 'General safeguarding concern'
  >('Needs prompt follow-up (24–48 hrs)');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [reporterName, setReporterName] = useState('');
  const [reporterContact, setReporterContact] = useState('');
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

    const parsed = reportSchema.safeParse({
      whatHappened,
      location,
      urgency,
      isAnonymous,
      reporterName: isAnonymous ? '' : reporterName,
      reporterContact: isAnonymous ? '' : reporterContact,
      honeypot,
    });

    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      const mapped: Record<string, string> = {};
      for (const [key, errs] of Object.entries(flattened)) {
        if (errs && errs[0]) mapped[key] = errs[0];
      }
      setFieldErrors(mapped);
      setError(parsed.error.issues[0]?.message || 'Please review the form details.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await postFormJson('/api/report', parsed.data);
      setSubmitted(true);
      showToast({
        title: 'Concern submitted confidentially',
        description: data.message,
        variant: 'success',
      });
      setWhatHappened('');
      setLocation('');
      setReporterName('');
      setReporterContact('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Submission error.';
      setError(msg);
      setFallbackMailto(
        buildMailtoHref(
          siteConfig.safeguardingEmail,
          `[URGENT SAFEGUARDING REPORT] ${parsed.data.urgency} — ${parsed.data.location}`,
          [
            `Urgency: ${parsed.data.urgency}`,
            `Location / Sub-County: ${parsed.data.location}`,
            `Reporter Name: ${parsed.data.isAnonymous ? 'Anonymous' : parsed.data.reporterName || 'Not provided'}`,
            `Reporter Contact: ${parsed.data.isAnonymous ? 'Anonymous' : parsed.data.reporterContact || 'Not provided'}`,
            '',
            `Details:`,
            parsed.data.whatHappened,
          ]
        )
      );
      showToast({ title: 'Could not transmit report', description: msg, variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-sand-100 border border-brand-900/15 rounded-2xl p-6 md:p-8 text-brand-900">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="text-2xl font-medium">Thank you for speaking up</h2>
            <p className="mt-2 text-sm md:text-base text-ink-700 leading-relaxed">
              Your report has been forwarded confidentially to the designated safeguarding contact and is never stored in public logs.
            </p>
            <p className="mt-3 text-sm text-ink-700">
              If a child is in immediate danger, please call local emergency services or Childline Kenya on{' '}
              <a
                href={`tel:${siteConfig.childlineNumber}`}
                className="font-semibold text-ink-900 underline underline-offset-4"
              >
                {siteConfig.childlineNumber}
              </a>{' '}
              right away.
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-5"
              onClick={() => setSubmitted(false)}
            >
              Submit another concern
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off" noValidate>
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

      <div className="flex items-center gap-2 text-sm text-ink-600">
        <Lock className="w-4 h-4 text-brand-700 shrink-0" aria-hidden="true" />
        <span>
          Treated in strict confidence under Article 9 safeguarding standards. Anonymous reports are welcome.
        </span>
      </div>

      <div>
        <label htmlFor="report-what" className="block text-sm font-semibold text-ink-900 mb-1.5">
          What happened or what concern are you reporting?
        </label>
        <p id="report-what-help" className="text-sm text-ink-600 mb-2">
          Share clear, factual information. Please avoid posting public details on social media.
        </p>
        <textarea
          id="report-what"
          rows={5}
          required
          value={whatHappened}
          onChange={(e) => {
            setWhatHappened(e.target.value);
            if (fieldErrors.whatHappened) setFieldErrors((cur) => ({ ...cur, whatHappened: '' }));
          }}
          aria-invalid={Boolean(fieldErrors.whatHappened)}
          aria-describedby={fieldErrors.whatHappened ? 'report-what-error' : 'report-what-help'}
          placeholder="Describe what you observed, when it occurred, and any immediate safety concerns…"
          className="w-full px-4 py-3 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900"
        />
        {fieldErrors.whatHappened && (
          <p id="report-what-error" className="mt-1 text-sm text-danger">
            {fieldErrors.whatHappened}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="report-location" className="block text-sm font-semibold text-ink-900 mb-1.5">
            Location (ward, town, or sub-county)
          </label>
          <input
            id="report-location"
            type="text"
            autoComplete="off"
            required
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              if (fieldErrors.location) setFieldErrors((cur) => ({ ...cur, location: '' }));
            }}
            aria-invalid={Boolean(fieldErrors.location)}
            aria-describedby={fieldErrors.location ? 'report-location-error' : undefined}
            placeholder="e.g. Kisii Central, Bobasi, Nyanchwa"
            className="w-full px-4 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
          />
          {fieldErrors.location && (
            <p id="report-location-error" className="mt-1 text-sm text-danger">
              {fieldErrors.location}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="report-urgency" className="block text-sm font-semibold text-ink-900 mb-1.5">
            Urgency level
          </label>
          <select
            id="report-urgency"
            value={urgency}
            onChange={(e) =>
              setUrgency(
                e.target.value as
                  | 'Immediate danger / urgent'
                  | 'Needs prompt follow-up (24–48 hrs)'
                  | 'General safeguarding concern'
              )
            }
            className="w-full px-4 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
          >
            <option value="Immediate danger / urgent">Immediate danger / urgent</option>
            <option value="Needs prompt follow-up (24–48 hrs)">Needs prompt follow-up (24–48 hrs)</option>
            <option value="General safeguarding concern">General safeguarding concern</option>
          </select>
        </div>
      </div>

      <div className="pt-2 border-t border-brand-900/10">
        <label className="flex items-center gap-3 text-sm font-medium text-ink-900 cursor-pointer">
          <input
            type="checkbox"
            checked={isAnonymous}
            onChange={(e) => setIsAnonymous(e.target.checked)}
            className="w-4 h-4 accent-brand-600 rounded"
          />
          <span>I prefer to remain anonymous</span>
        </label>

        {!isAnonymous && (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="report-name" className="block text-sm font-semibold text-ink-700 mb-1.5">
                Your name (optional)
              </label>
              <input
                id="report-name"
                type="text"
                autoComplete="off"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
              />
            </div>
            <div>
              <label htmlFor="report-contact" className="block text-sm font-semibold text-ink-700 mb-1.5">
                Phone or email so we can follow up (optional)
              </label>
              <input
                id="report-contact"
                type="text"
                autoComplete="off"
                value={reporterContact}
                onChange={(e) => setReporterContact(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
              />
            </div>
          </div>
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
              <span>Send report via your email app ({siteConfig.safeguardingEmail})</span>
            </a>
          )}
        </div>
      )}

      <Button type="submit" variant="primary" size="lg" disabled={submitting}>
        {submitting ? 'Sending confidentially…' : 'Submit safeguarding concern'}
      </Button>
    </form>
  );
}
