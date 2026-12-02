import { AlertTriangle, PhoneCall } from 'lucide-react';
import { siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { usePageMeta } from '../lib/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Card } from '../components/Card';
import { ReportForm } from '../components/ReportForm';
import { PageBackdrop } from '../components/PageBackdrop';

export function ReportPage() {
  usePageMeta(
    'Report a Child Protection Concern',
    'Safely and confidentially report a child protection or safeguarding concern in Kisii County. Anonymous reporting is welcome.'
  );

  return (
    <section className="relative bg-cream overflow-hidden pt-10 pb-16 md:py-16">
      <PageBackdrop src={siteImages.sanctuaryGrove} scrim="soft" />
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Report a Concern' }]} />

        {/* Urgent-help box at the top */}
        <div
          role="region"
          aria-label="Immediate danger urgent help"
          className="mb-8 rounded-2xl bg-clay-100 border border-danger/30 p-5 md:p-6 flex items-start gap-4"
        >
          <AlertTriangle className="w-6 h-6 text-danger shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-semibold text-ink-900">
              If a child is in immediate danger, call emergency services or Childline Kenya on{' '}
              <span className="underline underline-offset-4">{siteConfig.childlineNumber}</span>
            </h2>
            <p className="mt-1.5 text-sm text-ink-700 leading-relaxed">
              Do not wait for an email reply if someone is at immediate risk of harm. Contact the nearest Police Child Protection Desk, Sub-County Children’s Office, or Childline Kenya {siteConfig.childlineNumber}.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-danger">
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>Childline Kenya: {siteConfig.childlineNumber}</span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-semibold text-ink-900 leading-tight">
            Report a child protection concern
          </h1>
          <p className="mt-3 text-base text-ink-700 leading-relaxed">
            This form routes directly to our designated safeguarding address. Submissions are never stored in public logs, and you may report anonymously.
          </p>
        </div>

        <Card className="p-6 md:p-8">
          <ReportForm />
        </Card>
      </div>
    </section>
  );
}
