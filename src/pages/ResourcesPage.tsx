import { FileBadge2, ShieldCheck, Scale, Users, FileSpreadsheet } from 'lucide-react';
import { siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { constitutionalObjectives, governanceOverview } from '../content/leadership';
import { usePageMeta } from '../lib/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Accordion } from '../components/Accordion';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';

export function ResourcesPage() {
  usePageMeta(
    'Governance & Resources',
    'Official KICCHI-Care CBO registration details, governance framework, constitutional objectives, and safeguarding standards.'
  );

  const { registrationDetails } = siteConfig;

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-14 pb-16 md:py-22">
        <PageBackdrop src={siteImages.educationDesk} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Governance & Resources' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
              Transparency &amp; registration
            </p>
            <h1 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-semibold text-ink-900 leading-[1.08]">
              Coalition governance &amp; official registration
            </h1>
            <p className="mt-4 text-base md:text-lg text-ink-700 leading-relaxed">
              KICCHI-Care operates under the Community Group Registration Act (No. 30 of 2022) with clear accountability, Article 9 child safeguarding rules, and cooperative oversight across Kisii County.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16 border-t border-brand-900/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Official CBO Registration Card */}
          <Card className="bg-brand-50/70 p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
                <FileBadge2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-ink-900">
                  {registrationDetails.certificateType}
                </h2>
                <p className="mt-1 text-sm text-ink-700">{registrationDetails.act}</p>
                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                  <div className="bg-white rounded-xl border border-brand-900/10 p-3.5">
                    <dt className="text-[13px] text-ink-600">Registered Group Name</dt>
                    <dd className="mt-1 font-semibold text-ink-900">{registrationDetails.groupName}</dd>
                  </div>
                  <div className="bg-white rounded-xl border border-brand-900/10 p-3.5">
                    <dt className="text-[13px] text-ink-600">Registration No.</dt>
                    <dd className="mt-1 font-semibold text-ink-900 tabular-nums">
                      {registrationDetails.registrationNo}
                    </dd>
                  </div>
                  <div className="bg-white rounded-xl border border-brand-900/10 p-3.5">
                    <dt className="text-[13px] text-ink-600">Serial No. &amp; Date</dt>
                    <dd className="mt-1 font-semibold text-ink-900 tabular-nums">
                      {registrationDetails.serialNo} · {registrationDetails.dateOfRegistration}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-center gap-2.5 mb-3">
                <Users className="w-5 h-5 text-brand-700" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-ink-900">{governanceOverview.highestBody}</h2>
              </div>
              <p className="text-sm text-ink-700 leading-relaxed">
                {governanceOverview.highestBodyDescription}
              </p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-2.5 mb-3">
                <Scale className="w-5 h-5 text-brand-700" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-ink-900">Executive Committee</h2>
              </div>
              <p className="text-sm text-ink-700 leading-relaxed">
                {governanceOverview.executiveDescription}
              </p>
            </Card>
          </div>

          {/* Financial Stewardship & Reporting Summary */}
          <Card className="p-6 md:p-8 bg-cream/60">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-brand-900 text-sun-400 flex items-center justify-center shrink-0">
                <FileSpreadsheet className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-ink-900">
                  Financial Stewardship &amp; Annual Reporting
                </h2>
                <p className="mt-2 text-sm md:text-base text-ink-700 leading-relaxed">
                  All public contributions are held exclusively in KICCHI-Care’s designated KCB Bank Kisii Branch account ({siteConfig.donationConfig.accountName}) requiring dual signatory authorisation. An annual financial summary and programme report are presented to member CCIs at the Annual General Meeting and filed with Kisii Central Social Services. Partners and donors may request formal verification or certified copies through our coalition desk.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button to="/get-involved#donate" variant="donate" size="sm">
                    View treasury details &amp; receipts
                  </Button>
                  <Button to="/contact" variant="secondary" size="sm">
                    Request governance documents
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 md:p-8">
            <div className="flex items-center gap-2.5 mb-4">
              <ShieldCheck className="w-5 h-5 text-brand-700" aria-hidden="true" />
              <h2 className="text-xl font-semibold text-ink-900">Constitutional Objectives</h2>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-ink-700 leading-relaxed">
              {constitutionalObjectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0" aria-hidden="true" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-brand-900/10 flex flex-wrap gap-3">
              <Button to="/safeguarding" variant="primary" size="sm">
                Read Article 9 Safeguarding Policy
              </Button>
              <Button to="/contact" variant="secondary" size="sm">
                Request official coalition documents
              </Button>
            </div>
          </Card>

          <div className="pt-4">
            <h2 className="text-2xl font-semibold text-ink-900 mb-5">
              Donor &amp; Referrer Frequently Asked Questions
            </h2>
            <Accordion items={siteConfig.donorAndReferrerFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
