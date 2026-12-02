import React, { useState } from 'react';
import { CheckCircle2, Info, Smartphone, Landmark, Mail, Copy, Check } from 'lucide-react';
import { siteConfig } from '../content/siteConfig';
import { receiptRequestSchema } from '../lib/validators';
import { buildMailtoHref, postFormJson } from '../lib/formSubmit';
import { useToast } from '../context/ToastContext';
import { Button } from './Button';

const PRESET_AMOUNTS = [
  {
    amount: '500',
    label: 'KES 500',
    outcome: 'Exercise books and basic school stationery supplies',
  },
  {
    amount: '1000',
    label: 'KES 1,000',
    outcome: 'Social-worker family tracing phone & local travel coordination',
  },
  {
    amount: '2500',
    label: 'KES 2,500',
    outcome: 'Caregiver parenting workshop & reintegration home visit',
  },
] as const;

export function DonationPanel() {
  const { showToast } = useToast();
  const [frequency, setFrequency] = useState<'one-off' | 'monthly'>('one-off');
  const [selectedPreset, setSelectedPreset] = useState<string>('1000');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [channel, setChannel] = useState<'M-Pesa' | 'Bank Transfer'>('M-Pesa');
  const [amountKes, setAmountKes] = useState('1000');
  const [referenceCode, setReferenceCode] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { donationConfig } = siteConfig;

  async function handleCopy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      showToast({ title: `${label} copied`, description: value, variant: 'success' });
      window.setTimeout(() => {
        setCopiedField((cur) => (cur === label ? null : cur));
      }, 2200);
    } catch {
      showToast({
        title: `Copy ${label}`,
        description: `Please enter ${value} in your banking or M-Pesa app.`,
        variant: 'info',
      });
    }
  }

  function handleSelectPreset(presetAmount: string) {
    setSelectedPreset(presetAmount);
    if (presetAmount === 'custom') {
      setAmountKes('');
      const el = document.getElementById('receipt-amount');
      if (el) el.focus();
    } else {
      setAmountKes(presetAmount);
      if (fieldErrors.amountKes) setFieldErrors((cur) => ({ ...cur, amountKes: '' }));
    }
  }

  async function handleReceiptSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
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
      const flattened = parsed.error.flatten().fieldErrors;
      const mapped: Record<string, string> = {};
      for (const [key, errs] of Object.entries(flattened)) {
        if (errs && errs[0]) mapped[key] = errs[0];
      }
      setFieldErrors(mapped);
      setError(parsed.error.issues[0]?.message || 'Please check the receipt fields.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await postFormJson('/api/receipt-request', parsed.data);
      setSubmitted(true);
      showToast({
        title: frequency === 'monthly' ? 'Monthly pledge & receipt recorded' : 'Receipt request sent',
        description: data.message,
        variant: 'success',
      });
      setDonorName('');
      setEmail('');
      setReferenceCode('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Submission failed.';
      setError(msg);
      setFallbackMailto(
        buildMailtoHref(
          siteConfig.email,
          `[KICCHI CARE Donation Receipt Request] ${parsed.data.donorName}`,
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

  const activeOutcome =
    PRESET_AMOUNTS.find((p) => p.amount === selectedPreset)?.outcome ||
    'Flexible support allocated by the coalition treasury toward schooling and family reintegration.';

  return (
    <div className="bg-white rounded-2xl border border-brand-900/10 shadow-sm p-4 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 sm:pb-6 border-b border-brand-900/10">
        <div>
          <h3 className="text-xl sm:text-2xl font-medium text-ink-900">Support KICCHI CARE</h3>
          <p className="text-sm text-ink-700 mt-1">
            Direct stewardship funding family strengthening, schooling continuity, and safe reintegration follow-up.
          </p>
        </div>

        {/* One-off / Monthly toggle */}
        <div
          className="inline-flex items-center p-1 rounded-full bg-sand-100 border border-brand-900/10 self-start"
          role="group"
          aria-label="Donation frequency"
        >
          <button
            type="button"
            onClick={() => setFrequency('one-off')}
            aria-pressed={frequency === 'one-off'}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              frequency === 'one-off'
                ? 'bg-brand-700 text-white shadow-sm'
                : 'text-ink-700 hover:text-ink-900'
            }`}
          >
            One-off gift
          </button>
          <button
            type="button"
            onClick={() => setFrequency('monthly')}
            aria-pressed={frequency === 'monthly'}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              frequency === 'monthly'
                ? 'bg-brand-700 text-white shadow-sm'
                : 'text-ink-700 hover:text-ink-900'
            }`}
          >
            Monthly giving
          </button>
        </div>
      </div>

      {/* Suggested Contribution Focus */}
      <div className="mt-5 sm:mt-6">
        <p className="text-sm font-semibold text-ink-900 mb-3">
          Choose a suggested contribution focus ({frequency === 'monthly' ? 'monthly pledge' : 'one-off gift'})
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {PRESET_AMOUNTS.map((preset) => {
            const active = selectedPreset === preset.amount;
            return (
              <button
                key={preset.amount}
                type="button"
                onClick={() => handleSelectPreset(preset.amount)}
                aria-pressed={active}
                className={`rounded-xl border px-3.5 py-3 sm:px-4 sm:py-3.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-brand-700 bg-sand-100 text-brand-900 ring-1 ring-brand-700/30'
                    : 'border-brand-900/15 bg-cream/50 text-ink-900 hover:border-brand-600/40'
                }`}
              >
                <span className="block font-[var(--font-display)] text-base sm:text-lg font-medium tabular-nums">
                  {preset.label}
                </span>
                <span className="hidden sm:block mt-1 text-sm text-ink-600 leading-snug">
                  {preset.outcome}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleSelectPreset('custom')}
            aria-pressed={selectedPreset === 'custom'}
            className={`rounded-xl border px-3.5 py-3 sm:px-4 sm:py-3.5 text-left transition-colors cursor-pointer ${
              selectedPreset === 'custom'
                ? 'border-brand-700 bg-sand-100 text-brand-900 ring-1 ring-brand-700/30'
                : 'border-brand-900/15 bg-cream/50 text-ink-900 hover:border-brand-600/40'
            }`}
          >
            <span className="block font-[var(--font-display)] text-base sm:text-lg font-medium">Custom</span>
            <span className="hidden sm:block mt-1 text-sm text-ink-600 leading-snug">
              Any amount toward care &amp; education
            </span>
          </button>
        </div>

        <div className="mt-4 rounded-xl bg-sand-100 border border-brand-900/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-sm text-ink-800">
            <span className="font-semibold text-brand-900">Selected focus: </span>
            <span>{activeOutcome}</span>
          </div>
          <span className="text-sm font-semibold text-brand-700 shrink-0">
            Official emailed receipt issued upon verification
          </span>
        </div>
      </div>

      {/* Donor assurance notice */}
      <div className="mt-5 rounded-xl bg-cream border border-clay-600/25 p-4 flex items-start gap-3 text-sm text-ink-900">
        <Info className="w-5 h-5 text-clay-600 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-semibold">{donationConfig.note}</p>
          <p className="text-ink-700 mt-1">
            {frequency === 'monthly'
              ? 'To sustain ongoing reintegration follow-up each month, submit your monthly pledge in the form below alongside your first transfer reference—our Treasurer will issue a standing-order schedule reference and monthly receipts.'
              : 'Send via M-Pesa Paybill (522522) or KCB Bank Kisii Branch below, then record your transfer code in the form to receive an official coalition receipt.'}
          </p>
        </div>
      </div>

      {/* M-Pesa & Bank transfer blocks with one-click Copy buttons */}
      <div className="mt-5 sm:mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div className="rounded-2xl bg-cream border border-brand-900/10 p-4 sm:p-5">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-lg bg-sand-100 text-brand-700 flex items-center justify-center">
              <Smartphone className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-lg font-medium text-ink-900">M-Pesa Paybill (KCB)</h4>
          </div>
          <dl className="space-y-3 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-brand-900/10">
              <dt className="text-ink-600">Paybill Number</dt>
              <dd className="flex items-center gap-2 font-semibold text-ink-900 tabular-nums">
                <span>{donationConfig.mpesaPaybill}</span>
                <button
                  type="button"
                  onClick={() => handleCopy('Paybill Number', donationConfig.mpesaPaybill)}
                  aria-label="Copy Paybill number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-brand-900/15 text-sm font-medium text-brand-800 hover:bg-sand-100 cursor-pointer"
                >
                  {copiedField === 'Paybill Number' ? (
                    <>
                      <Check className="w-4 h-4 text-brand-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-brand-900/10">
              <dt className="text-ink-600">Account Number</dt>
              <dd className="flex items-center gap-2 font-semibold text-ink-900 tabular-nums">
                <span>{donationConfig.mpesaAccount}</span>
                <button
                  type="button"
                  onClick={() => handleCopy('M-Pesa Account', donationConfig.mpesaAccount)}
                  aria-label="Copy M-Pesa Account number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-brand-900/15 text-sm font-medium text-brand-800 hover:bg-sand-100 cursor-pointer"
                >
                  {copiedField === 'M-Pesa Account' ? (
                    <>
                      <Check className="w-4 h-4 text-brand-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </dd>
            </div>
            <div className="flex justify-between gap-2 pt-0.5">
              <dt className="text-ink-600">Account Name</dt>
              <dd className="font-semibold text-ink-900">{donationConfig.accountName}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl bg-cream border border-brand-900/10 p-4 sm:p-5">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-lg bg-sand-100 text-brand-700 flex items-center justify-center">
              <Landmark className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-lg font-medium text-ink-900">Bank Transfer</h4>
          </div>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-2 pb-2.5 border-b border-brand-900/10">
              <dt className="text-ink-600">Bank &amp; Branch</dt>
              <dd className="font-semibold text-ink-900 text-right">
                {donationConfig.bankName} · {donationConfig.bankBranch}
              </dd>
            </div>
            <div className="flex justify-between gap-2 pb-2.5 border-b border-brand-900/10">
              <dt className="text-ink-600">Account Title</dt>
              <dd className="font-semibold text-ink-900 text-right">{donationConfig.accountName}</dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <dt className="text-ink-600">Account Number</dt>
              <dd className="flex items-center gap-2 font-semibold text-ink-900 tabular-nums">
                <span>{donationConfig.accountNumber}</span>
                <button
                  type="button"
                  onClick={() => handleCopy('Bank Account Number', donationConfig.accountNumber)}
                  aria-label="Copy Bank Account number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-brand-900/15 text-sm font-medium text-brand-800 hover:bg-sand-100 cursor-pointer"
                >
                  {copiedField === 'Bank Account Number' ? (
                    <>
                      <Check className="w-4 h-4 text-brand-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Request a receipt / pledge confirmation form */}
      <div className="mt-8 pt-6 border-t border-brand-900/10">
        <h4 className="text-lg font-medium text-ink-900">
          {frequency === 'monthly'
            ? 'Register monthly support & request receipt'
            : 'Request an official receipt'}
        </h4>
        <p className="text-sm text-ink-700 mt-1">
          After making a contribution, share your transfer reference so our Treasurer can issue an acknowledgement receipt by email.
        </p>

        {submitted ? (
          <div className="mt-4 rounded-xl bg-sand-100 border border-brand-900/15 p-4 flex items-start gap-3 text-sm text-brand-900">
            <CheckCircle2 className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Receipt request recorded</p>
              <p className="mt-0.5 text-ink-700">
                Thank you for supporting KICCHI CARE. Our Treasurer will verify and reply via email.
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
                <label htmlFor="receipt-name" className="block text-sm font-semibold text-ink-700 mb-1.5">
                  Full name or organisation
                </label>
                <input
                  id="receipt-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={donorName}
                  onChange={(e) => {
                    setDonorName(e.target.value);
                    if (fieldErrors.donorName) setFieldErrors((cur) => ({ ...cur, donorName: '' }));
                  }}
                  aria-invalid={Boolean(fieldErrors.donorName)}
                  aria-describedby={fieldErrors.donorName ? 'receipt-name-error' : undefined}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
                />
                {fieldErrors.donorName && (
                  <p id="receipt-name-error" className="mt-1 text-sm text-danger">
                    {fieldErrors.donorName}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="receipt-email" className="block text-sm font-semibold text-ink-700 mb-1.5">
                  Email for receipt
                </label>
                <input
                  id="receipt-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors((cur) => ({ ...cur, email: '' }));
                  }}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'receipt-email-error' : undefined}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
                />
                {fieldErrors.email && (
                  <p id="receipt-email-error" className="mt-1 text-sm text-danger">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="receipt-channel" className="block text-sm font-semibold text-ink-700 mb-1.5">
                  Payment channel
                </label>
                <select
                  id="receipt-channel"
                  value={channel}
                  onChange={(e) => setChannel(e.target.value as 'M-Pesa' | 'Bank Transfer')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
                >
                  <option value="M-Pesa">M-Pesa</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
              </div>
              <div>
                <label htmlFor="receipt-amount" className="block text-sm font-semibold text-ink-700 mb-1.5">
                  Contribution amount (KES)
                </label>
                <input
                  id="receipt-amount"
                  type="text"
                  inputMode="numeric"
                  required
                  placeholder="e.g. 2,500"
                  value={amountKes}
                  onChange={(e) => {
                    setAmountKes(e.target.value);
                    const match = PRESET_AMOUNTS.find((p) => p.amount === e.target.value.trim());
                    setSelectedPreset(match ? match.amount : 'custom');
                    if (fieldErrors.amountKes) setFieldErrors((cur) => ({ ...cur, amountKes: '' }));
                  }}
                  aria-invalid={Boolean(fieldErrors.amountKes)}
                  aria-describedby={fieldErrors.amountKes ? 'receipt-amount-error' : undefined}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px] tabular-nums"
                />
                {fieldErrors.amountKes && (
                  <p id="receipt-amount-error" className="mt-1 text-sm text-danger">
                    {fieldErrors.amountKes}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="receipt-ref" className="block text-sm font-semibold text-ink-700 mb-1.5">
                Transaction reference / M-Pesa code (optional)
              </label>
              <input
                id="receipt-ref"
                type="text"
                value={referenceCode}
                onChange={(e) => setReferenceCode(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
              />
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
                    <span>Send receipt request via your email app ({siteConfig.email})</span>
                  </a>
                )}
              </div>
            )}

            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting
                ? 'Sending request…'
                : frequency === 'monthly'
                  ? 'Submit monthly pledge & receipt'
                  : 'Request a receipt'}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
