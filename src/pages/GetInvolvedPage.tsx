import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { DonationPanel } from '../components/DonationPanel';
import { PartnerForm } from '../components/PartnerForm';
import { siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';

export function GetInvolvedPage() {
  usePageMeta(
    'Get Involved',
    'Donate, volunteer with safeguarding vetting, partner as a school, church, or NGO, or refer a child and family in Kisii County.'
  );

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-8 pb-10 sm:pt-12 sm:pb-14 md:py-22">
        <PageBackdrop src={siteImages.homeCareCommunity} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Get Involved' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-2 sm:mb-3">
              Stand with children and families
            </p>
            <h1 className="text-[clamp(1.9rem,4.2vw,3.5rem)] font-medium text-ink-900 leading-[1.08]">
              Ways to support KICCHI CARE in Kisii County
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-ink-700 leading-relaxed">
              Whether through financial stewardship, vetted volunteering, institutional partnership, or referring a family in need of support, your involvement helps children grow up safely.
            </p>
            <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3">
              <a
                href="#donate"
                className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-brand-700 bg-white text-brand-900 text-xs sm:text-sm font-semibold hover:bg-sand-100 transition-colors"
              >
                Give &amp; M-Pesa
              </a>
              <Link
                to="/volunteer"
                className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-brand-700 text-brand-900 text-xs sm:text-sm font-medium hover:bg-sand-100 transition-colors"
              >
                Volunteer
              </Link>
              <a
                href="#partner"
                className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-brand-700 text-brand-900 text-xs sm:text-sm font-medium hover:bg-sand-100 transition-colors"
              >
                Partner with us
              </a>
              <a
                href="#refer"
                className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-brand-700 text-brand-900 text-xs sm:text-sm font-medium hover:bg-sand-100 transition-colors"
              >
                Refer a child or family
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Donate */}
      <section id="donate" className="bg-white py-10 md:py-20 border-t border-brand-900/10 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Lawful resource mobilisation"
            title="Donate to support care and reintegration"
            className="mb-5 md:mb-8"
          />
          <DonationPanel />
        </div>
      </section>

      {/* Partner */}
      <section id="partner" className="bg-sand-100 py-10 md:py-24 border-t border-brand-900/10 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Institutional collaboration"
            title="Partner with us"
            description="Churches, schools, NGOs, health clinics, and businesses across Kisii County can collaborate on education support, caregiver livelihoods, and awareness."
            className="mb-5 md:mb-8"
          />
          <Card className="p-4 sm:p-6 md:p-8">
            <PartnerForm />
          </Card>
        </div>
      </section>

      {/* Refer a child or family */}
      <section id="refer" className="bg-white py-10 md:py-24 border-t border-brand-900/10 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Card className="bg-sand-100 p-4 sm:p-6 md:p-8">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="hidden sm:flex w-11 h-11 rounded-xl bg-brand-600 text-white items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-medium text-ink-900">Refer a child or family for support</h2>
                <p className="mt-2 text-sm sm:text-base text-ink-700 leading-relaxed">
                  If you are a teacher, pastor, local leader, neighbour, or caregiver concerned about a child’s safety or a family in crisis in Kisii County, please submit a confidential referral. If a child is in immediate danger, contact emergency services or Childline Kenya on{' '}
                  <a href={`tel:${siteConfig.childlineNumber}`} className="font-semibold text-clay-600 underline underline-offset-4">
                    {siteConfig.childlineNumber}
                  </a>{' '}
                  first.
                </p>
                <div className="mt-4 sm:mt-5 flex flex-wrap gap-2.5 sm:gap-3">
                  <Button to="/contact" variant="primary" size="sm">
                    Contact our team
                  </Button>
                  <Button to="/report" variant="secondary" size="sm">
                    Report a concern
                  </Button>
                  <Button to="/safeguarding" variant="ghost" size="sm">
                    Read Article 9 rules
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
