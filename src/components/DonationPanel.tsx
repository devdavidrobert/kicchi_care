import React, { useState } from 'react';
import { CheckCircle2, Info, Smartphone, Landmark, Mail } from 'lucide-react';
import { siteConfig } from '../content/siteConfig';
import { receiptRequestSchema } from '../lib/validators';
import { buildMailtoHref, postFormJson } from '../lib/formSubmit';
import { useToast } from '../context/ToastContext';
import { Button } from './Button';

export function DonationPanel() {
  const { showToast } = useToast();
  const [frequency, setFrequency] = useState<'one-off' | 'monthly'>('one-off');
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [channel, setChannel] = useState<'M-Pesa' | 'Bank Transfer'>('M-Pesa');
  const [amountKes, setAmountKes] = useState('');
  const [referenceCode, setReferenceCode] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { donationConfig } = siteConfig;

  async function handleReceiptSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFallbackMailto(null);

    const parsed = receiptRequestSchema.safeParse({
      donorName,
      email,
      frequency,
      channel,
      amountKes,
      referenceCode,
      honeypot,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Please check the receipt fields.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await postFormJson('/api/receipt-request', parsed.data);
      setSubmitted(true);
      showToast({
        title: 'Receipt request sent',
        description: data.message,
        variant: 'success',
      });
      setDonorName('');
      setEmail('');
      setAmountKes('');
      setReferenceCode('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Submission failed.';
      setError(msg);
      setFallbackMailto(
        buildMailtoHref(
          siteConfig.email,
          `[KICCHI-Care Donation Receipt Request] ${parsed.data.donorName}`,
          [
            `Donor Name: ${parsed.data.donorName}`,
            `Email: ${parsed.data.email}`,
            `Frequency: ${parsed.data.frequency}`,
            `Channel: ${parsed.data.channel}`,
            `Amount (KES): ${parsed.data.amountKes}`,
            `Reference / M-Pesa Code: ${parsed.data.referenceCode || 'Not provided'}`,
          ]
        )
      );
      showToast({ title: 'Could not send request', description: msg, variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-brand-900/10 shadow-sm p-6 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-brand-900/10">
        <div>
          <h3 className="text-2xl font-semibold text-ink-900">Support KICCHI-Care</h3>
          <p className="text-sm text-ink-700 mt-1">
            Lawful resource mobilisation supporting family strengthening, schooling, and reintegration follow-up.
          </p>
        </div>

        {/* One-off / Monthly toggle */}
        <div
          className="inline-flex items-center p-1 rounded-full bg-brand-50 border border-brand-900/10 self-start"
          role="group"
          aria-label="Donation frequency"
        >
          <button
            type="button"
            onClick={() => setFrequency('one-off')}
            aria-pressed={frequency === 'one-off'}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              frequency === 'one-off'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-ink-700 hover:text-ink-900'
            }`}
          >
            One-off gift
          </button>
          <button
            type="button"
            onClick={() => setFrequency('monthly')}
            aria-pressed={frequency === 'monthly'}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              frequency === 'monthly'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-ink-700 hover:text-ink-900'
            }`}
          >
            Monthly giving
          </button>
        </div>
      </div>

      {/* Verification notice */}
      <div className="mt-6 rounded-xl bg-sun-100 border border-sun-500/30 p-4 flex items-start gap-3 text-sm text-ink-900">
        <Info className="w-5 h-5 text-sun-600 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-semibold">{donationConfig.note}</p>
          <p className="text-ink-700 mt-0.5">
            {frequency === 'monthly'
              ? 'For recurring monthly support, please configure a standing order with your bank or M-Pesa using Paybill 522522 and Account 1357654036.'
              : 'Direct M-Pesa Paybill (522522) and KCB Bank Kisii Branch transfers go straight to the KICCHI-CARE REFORM account.'}
          </p>
        </div>
      </div>

      {/* M-Pesa & Bank transfer blocks */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-cream border border-brand-900/10 p-5">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center">
              <Smartphone className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-lg font-semibold text-ink-900">M-Pesa Paybill (KCB)</h4>
          </div>
          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between gap-2 pb-2 border-b border-brand-900/10">
              <dt className="text-ink-500">Paybill Number</dt>
              <dd className="font-semibold text-ink-900 tabular-nums">{donationConfig.mpesaPaybill}</dd>
            </div>
            <div className="flex justify-between gap-2 pb-2 border-b border-brand-900/10">
              <dt className="text-ink-500">Account Number</dt>
              <dd className="font-semibold text-ink-900 tabular-nums">{donationConfig.mpesaAccount}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-ink-500">Account Name</dt>
              <dd className="font-semibold text-ink-900">{donationConfig.accountName}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl bg-cream border border-brand-900/10 p-5">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center">
              <Landmark className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-lg font-semibold text-ink-900">Bank Transfer</h4>
          </div>
          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between gap-2 pb-2 border-b border-brand-900/10">
              <dt className="text-ink-500">Bank &amp; Branch</dt>
              <dd className="font-semibold text-ink-900 text-right">
                {donationConfig.bankName} · {donationConfig.bankBranch}
              </dd>
            </div>
            <div className="flex justify-between gap-2 pb-2 border-b border-brand-900/10">
              <dt className="text-ink-500">Account Title</dt>
              <dd className="font-semibold text-ink-900 text-right">{donationConfig.accountName}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-ink-500">Account Number</dt>
              <dd className="font-semibold text-ink-900 tabular-nums">{donationConfig.accountNumber}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Request a receipt form */}
      <div className="mt-8 pt-6 border-t border-brand-900/10">
        <h4 className="text-lg font-semibold text-ink-900">Request an official receipt</h4>
        <p className="text-sm text-ink-700 mt-1">
          After making a contribution, share your transfer reference so our Treasurer can issue an acknowledgement receipt.
        </p>

        {submitted ? (
          <div className="mt-4 rounded-xl bg-brand-50 border border-brand-500/30 p-4 flex items-start gap-3 text-sm text-brand-900">
            <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Receipt request recorded</p>
              <p className="mt-0.5 text-ink-700">
                Thank you for supporting KICCHI-Care. Our Treasurer will verify and reply via email.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleReceiptSubmit} className="mt-4 space-y-4" noValidate>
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
                <label htmlFor="receipt-name" className="block text-xs font-semibold text-ink-700 mb-1.5">
                  Full name or organisation
                </label>
                <input
                  id="receipt-name"
                  type="text"
                  required
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
                />
              </div>
              <div>
                <label htmlFor="receipt-email" className="block text-xs font-semibold text-ink-700 mb-1.5">
                  Email for receipt
                </label>
                <input
                  id="receipt-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
                />
              </div>
              <div>
                <label htmlFor="receipt-channel" className="block text-xs font-semibold text-ink-700 mb-1.5">
                  Payment channel
                </label>
                <select
                  id="receipt-channel"
                  value={channel}
                  onChange={(e) => setChannel(e.target.value as 'M-Pesa' | 'Bank Transfer')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
                >
                  <option value="M-Pesa">M-Pesa</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
              </div>
              <div>
                <label htmlFor="receipt-amount" className="block text-xs font-semibold text-ink-700 mb-1.5">
                  Contribution amount (KES)
                </label>
                <input
                  id="receipt-amount"
                  type="text"
                  required
                  placeholder="e.g. 2,500"
                  value={amountKes}
                  onChange={(e) => setAmountKes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="receipt-ref" className="block text-xs font-semibold text-ink-700 mb-1.5">
                Transaction reference / M-Pesa code (optional)
              </label>
              <input
                id="receipt-ref"
                type="text"
                value={referenceCode}
                onChange={(e) => setReferenceCode(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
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
                    <span>Send receipt request via your email app ({siteConfig.email})</span>
                  </a>
                )}
              </div>
            )}

            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? 'Sending request…' : 'Request a receipt'}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
