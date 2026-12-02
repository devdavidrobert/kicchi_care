import { useState } from 'react';
import { FileBadge2, ShieldCheck, Scale, Users, FileSpreadsheet, Download, ChevronDown } from 'lucide-react';
import { siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { constitutionalObjectives, governanceOverview } from '../content/leadership';
import { usePageMeta } from '../lib/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Accordion } from '../components/Accordion';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';

const governanceDocuments = [
  {
    title: 'Certificate of Registration (Official Scan)',
    summary:
      'Signed Certificate of Registration for Community Groups (No. DSD/45/267/02/261519, Serial CBO 0028930) issued on 15/10/2026 by the Directorate of Social Development.',
    href: '/documents/kicchi-care-certificate-of-registration.pdf',
    meta: 'PDF · Official Certificate',
  },
  {
    title: 'KICCHI CARE Constitution',
    summary:
      'Complete coalition Constitution covering Preamble, Vision & Mission, Objectives (Article 4), Activities (Article 5), Membership, Governance, and Article 9 Safeguarding.',
    href: '/documents/kicchi-care-constitution.pdf',
    meta: 'PDF · Articles 1–16 (5 Pages)',
  },
  {
    title: 'Article 9 Child Safeguarding & UNCRC Policy',
    summary:
      'Verbatim Article 9 Child Safeguarding and Confidentiality clauses aligned with UNCRC Article 9 (Non-Separation) and Kenya’s Children Act, 2022.',
    href: '/documents/kicchi-care-article-9-safeguarding-policy.pdf',
    meta: 'PDF · Article 9 & Statutory Alignment',
  },
  {
    title: 'Governance Charter & Fund Stewardship',
    summary:
      'Summary of General Meeting & Executive Committee oversight, dual-signatory KCB Kisii treasury controls, and annual Social Services reporting.',
    href: '/documents/kicchi-care-constitution-objectives-summary.pdf',
    meta: 'PDF · Stewardship Summary',
  },
] as const;

export function ResourcesPage() {
  const [showAllObjectives, setShowAllObjectives] = useState(false);

  usePageMeta(
    'Governance & Resources',
    'Official KICCHI CARE CBO registration details, downloadable governance PDFs, financial reporting standards, and safeguarding policy.'
  );

  const { registrationDetails } = siteConfig;

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-8 pb-10 sm:pt-12 sm:pb-14 md:py-22">
        <PageBackdrop src={siteImages.educationDesk} withShader shaderKey="resources-radiance" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Governance & Resources' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-2 sm:mb-3">
              Transparency &amp; registration
            </p>
            <h1 className="text-[clamp(1.9rem,4.2vw,3.5rem)] font-medium text-ink-900 leading-[1.08]">
              Coalition governance &amp; official registration
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-ink-700 leading-relaxed">
              KICCHI CARE operates under the Community Group Registration Act (No. 30 of 2022) with clear accountability, Article 9 child safeguarding rules, and cooperative oversight across Kisii County.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 md:py-16 border-t border-brand-900/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
          {/* Official CBO Registration Card + Scanned Certificate */}
          <Card className="bg-sand-100 p-4 sm:p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
              <div className="lg:col-span-7 flex items-start gap-3 sm:gap-4">
                <div className="hidden sm:flex w-11 h-11 rounded-xl bg-brand-700 text-white items-center justify-center shrink-0">
                  <FileBadge2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl sm:text-2xl font-medium text-ink-900">
                    {registrationDetails.certificateType}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-ink-700">{registrationDetails.act}</p>
                  <dl className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 text-sm">
                    <div className="bg-white rounded-xl border border-brand-900/10 p-3 sm:p-3.5 sm:col-span-2">
                      <dt className="text-xs sm:text-sm text-ink-600">Registered Group Name</dt>
                      <dd className="mt-0.5 sm:mt-1 font-semibold text-ink-900 break-words">
                        {registrationDetails.groupName}
                      </dd>
                    </div>
                    <div className="bg-white rounded-xl border border-brand-900/10 p-3 sm:p-3.5">
                      <dt className="text-xs sm:text-sm text-ink-600">Registration No.</dt>
                      <dd className="mt-0.5 sm:mt-1 font-semibold text-ink-900 tabular-nums break-all sm:break-normal">
                        {registrationDetails.registrationNo}
                      </dd>
                    </div>
                    <div className="bg-white rounded-xl border border-brand-900/10 p-3 sm:p-3.5">
                      <dt className="text-xs sm:text-sm text-ink-600">Serial No. &amp; Date</dt>
                      <dd className="mt-0.5 sm:mt-1 font-semibold text-ink-900 tabular-nums">
                        {registrationDetails.serialNo} · {registrationDetails.dateOfRegistration}
                      </dd>
                    </div>
                    <div className="bg-white rounded-xl border border-brand-900/10 p-3 sm:p-3.5">
                      <dt className="text-xs sm:text-sm text-ink-600">Location &amp; Division</dt>
                      <dd className="mt-0.5 sm:mt-1 font-medium text-ink-900">
                        {registrationDetails.location} · {registrationDetails.division} Division
                      </dd>
                    </div>
                    <div className="bg-white rounded-xl border border-brand-900/10 p-3 sm:p-3.5">
                      <dt className="text-xs sm:text-sm text-ink-600">Sub-County &amp; Constituency</dt>
                      <dd className="mt-0.5 sm:mt-1 font-medium text-ink-900">
                        {registrationDetails.subCounty} · {registrationDetails.constituency}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-ink-700">
                    Issued by <strong className="text-ink-900">{registrationDetails.issuedBy}</strong>, Kisii Central Social Development Office ({registrationDetails.officeStampDate}).
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="rounded-xl overflow-hidden border border-brand-900/15 bg-white shadow-sm">
                  <img
                    src="/documents/kicchi-care-certificate-of-registration.jpg"
                    alt="Official Republic of Kenya Certificate of Registration for Community Groups issued to KICCHI CARE REFORM AND REINTEGRATION CBO, Reg No DSD/45/267/02/261519"
                    width={1600}
                    height={1084}
                    loading="lazy"
                    className="w-full h-auto block"
                  />
                  <figcaption className="px-3.5 py-2.5 sm:px-4 sm:py-3 border-t border-brand-900/10 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="text-ink-600">Official CBO Certificate</span>
                    <a
                      href="/documents/kicchi-care-certificate-of-registration.pdf"
                      download
                      className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-900 underline-offset-4 hover:underline"
                    >
                      <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  </figcaption>
                </figure>
              </div>
            </div>
          </Card>

          {/* Downloadable Governance Pack */}
          <div>
            <h2 className="text-xl sm:text-2xl font-medium text-ink-900 mb-1.5 sm:mb-2">
              Official Registration &amp; Governance Documents
            </h2>
            <p className="text-sm md:text-base text-ink-700 mb-4 sm:mb-5">
              Authentic coalition registration records, Constitution (Articles 1–16), safeguarding policy, and financial accountability summaries.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
              {governanceDocuments.map((doc) => (
                <Card key={doc.href} className="p-4 sm:p-6 flex flex-col justify-between bg-cream">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clay-600 mb-1.5 sm:mb-2">
                      {doc.meta}
                    </p>
                    <h3 className="text-base sm:text-lg font-medium text-ink-900 leading-snug mb-1.5 sm:mb-2">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-ink-700 leading-relaxed line-clamp-2 sm:line-clamp-none">
                      {doc.summary}
                    </p>
                  </div>
                  <div className="mt-3.5 sm:mt-5 pt-3 sm:pt-4 border-t border-brand-900/10">
                    <a
                      href={doc.href}
                      download
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900 underline-offset-4 hover:underline"
                    >
                      <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-6">
            <Card className="p-4 sm:p-6">
              <div className="flex items-center gap-2.5 mb-2 sm:mb-3">
                <Users className="w-5 h-5 text-brand-700 shrink-0" aria-hidden="true" />
                <h2 className="text-lg sm:text-xl font-medium text-ink-900">{governanceOverview.highestBody}</h2>
              </div>
              <p className="text-sm md:text-base text-ink-700 leading-relaxed">
                {governanceOverview.highestBodyDescription}
              </p>
            </Card>
            <Card className="p-4 sm:p-6">
              <div className="flex items-center gap-2.5 mb-2 sm:mb-3">
                <Scale className="w-5 h-5 text-brand-700 shrink-0" aria-hidden="true" />
                <h2 className="text-lg sm:text-xl font-medium text-ink-900">Executive Committee</h2>
              </div>
              <p className="text-sm md:text-base text-ink-700 leading-relaxed">
                {governanceOverview.executiveDescription}
              </p>
            </Card>
          </div>

          {/* Financial Stewardship & Reporting Summary */}
          <Card id="reporting" className="p-4 sm:p-6 md:p-8 bg-sand-100">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="hidden sm:flex w-11 h-11 rounded-xl bg-brand-900 text-sand-100 items-center justify-center shrink-0">
                <FileSpreadsheet className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg sm:text-xl font-medium text-ink-900">
                  How funds are held &amp; reported
                </h2>
                <p className="mt-1.5 sm:mt-2 text-sm md:text-base text-ink-700 leading-relaxed">
                  All public contributions via M-Pesa Paybill 522522 (Account 1357654036) or direct bank deposit are held exclusively in KICCHI CARE’s KCB Bank Kisii Branch account ({siteConfig.donationConfig.accountName}), requiring dual-signatory authorisation under Executive Committee oversight.
                </p>
                <p className="hidden sm:block mt-2.5 text-sm md:text-base text-ink-700 leading-relaxed">
                  Our Treasurer reconciles incoming transfer codes against donor receipt requests, issues signed acknowledgement receipts by email, tables annual income-and-expenditure statements at the Annual General Meeting of Member CCIs, and files annual returns with Kisii Central Social Services as required under the Community Group Registration Act.
                </p>
                <div className="mt-4 sm:mt-5 flex flex-wrap gap-2.5 sm:gap-3">
                  <Button to="/get-involved#donate" variant="primary" size="sm">
                    View treasury details &amp; receipts
                  </Button>
                  <Button to="/contact" variant="secondary" size="sm">
                    Request certified governance copies
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4 sm:p-6 md:p-8">
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
              <ShieldCheck className="w-5 h-5 text-brand-700 shrink-0" aria-hidden="true" />
              <h2 className="text-lg sm:text-xl font-medium text-ink-900">Constitutional Objectives</h2>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3 text-sm text-ink-700 leading-relaxed">
              {constitutionalObjectives.map((obj, idx) => (
                <li
                  key={obj}
                  className={
                    idx >= 4 && !showAllObjectives
                      ? 'hidden sm:flex items-start gap-2.5'
                      : 'flex items-start gap-2.5'
                  }
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-700 mt-2 shrink-0" aria-hidden="true" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
            {constitutionalObjectives.length > 4 && (
              <div className="sm:hidden mt-3">
                <button
                  type="button"
                  onClick={() => setShowAllObjectives((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900"
                  aria-expanded={showAllObjectives}
                >
                  <span>
                    {showAllObjectives
                      ? 'Show fewer objectives'
                      : `Show all ${constitutionalObjectives.length} objectives`}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${showAllObjectives ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
            <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-brand-900/10 flex flex-wrap gap-2.5 sm:gap-3">
              <Button to="/safeguarding" variant="primary" size="sm">
                Read Article 9 Safeguarding Policy
              </Button>
              <Button to="/report" variant="secondary" size="sm">
                Report a safeguarding concern
              </Button>
            </div>
          </Card>

          <div id="faq" className="pt-2 sm:pt-4 scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-medium text-ink-900 mb-4 sm:mb-5">
              Donor &amp; Referrer Frequently Asked Questions
            </h2>
            <Accordion items={siteConfig.donorAndReferrerFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
