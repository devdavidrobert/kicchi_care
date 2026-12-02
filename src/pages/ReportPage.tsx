import { AlertTriangle, PhoneCall } from 'lucide-react';
import { siteConfig } from '../content/siteConfig';
import { usePageMeta } from '../lib/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Card } from '../components/Card';
import { ReportForm } from '../components/ReportForm';

export function ReportPage() {
  usePageMeta(
    'Report a Child Protection Concern',
    'Safely and confidentially report a child protection or safeguarding concern in Kisii County. Anonymous reporting is welcome.'
  );

  return (
    <section className="relative bg-cream overflow-hidden pt-8 pb-10 md:py-16">
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Report a Concern' }]} />

        {/* Urgent-help box at the top */}
        <div
          role="region"
          aria-label="Immediate danger urgent help"
          className="mb-6 sm:mb-8 rounded-2xl bg-clay-100 border border-danger/30 p-4 sm:p-5 md:p-6 flex items-start gap-3 sm:gap-4"
        >
          <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-danger shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="text-base sm:text-lg font-medium text-ink-900">
              If a child is in immediate danger, call emergency services or Childline Kenya on{' '}
              <a
                href={`tel:${siteConfig.childlineNumber}`}
                className="underline underline-offset-4 font-semibold hover:text-danger"
              >
                {siteConfig.childlineNumber}
              </a>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-700 leading-relaxed">
              Do not wait for an email reply if someone is at immediate risk of harm. Contact the nearest Police Child Protection Desk, Sub-County Children’s Office, or Childline Kenya{' '}
              <a
                href={`tel:${siteConfig.childlineNumber}`}
                className="font-semibold underline underline-offset-4 hover:text-danger"
              >
                {siteConfig.childlineNumber}
              </a>
              .
            </p>
            <a
              href={`tel:${siteConfig.childlineNumber}`}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-danger/10 hover:bg-danger/15 px-3.5 py-2 text-sm font-semibold text-danger min-h-[44px] transition-colors"
            >
              <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call Childline Kenya: {siteConfig.childlineNumber}</span>
            </a>
          </div>
        </div>

        <div className="mb-5 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium text-ink-900 leading-tight">
            Report a child protection concern
          </h1>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-ink-700 leading-relaxed">
            This form routes directly to our designated safeguarding address. Submissions are never stored in public logs, and you may report anonymously.
          </p>
        </div>

        <Card className="p-4 sm:p-6 md:p-8">
          <ReportForm />
        </Card>
      </div>
    </section>
  );
}
