import { ShieldAlert } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { DonationPanel } from '../components/DonationPanel';
import { VolunteerForm } from '../components/VolunteerForm';
import { PartnerForm } from '../components/PartnerForm';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { WaveDivider } from '../components/WaveDivider';
import { PageBackdrop } from '../components/PageBackdrop';

export function GetInvolvedPage() {
  usePageMeta(
    'Get Involved',
    'Donate, volunteer with safeguarding vetting, partner as a school, church, or NGO, or refer a child and family in Kisii County.'
  );

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-12 pb-14 md:py-18">
        <PageBackdrop src="/src/assets/images/home_care_community_1796001023741.jpg" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Get Involved' }]} />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-700 mb-2">Stand with children and families</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-ink-900 leading-tight">
              Ways to support KICCHI-Care in Kisii County
            </h1>
            <p className="mt-4 text-base md:text-lg text-ink-700 leading-relaxed">
              Whether through financial stewardship, vetted volunteering, institutional partnership, or referring a family in need of support, your involvement helps children grow up safely.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#donate"
                className="px-4 py-2 rounded-full bg-sun-500 text-ink-900 text-sm font-semibold hover:bg-sun-400 transition-colors"
              >
                Donate
              </a>
              <a
                href="#volunteer"
                className="px-4 py-2 rounded-full border border-brand-700 text-brand-900 text-sm font-medium hover:bg-brand-50 transition-colors"
              >
                Volunteer
              </a>
              <a
                href="#partner"
                className="px-4 py-2 rounded-full border border-brand-700 text-brand-900 text-sm font-medium hover:bg-brand-50 transition-colors"
              >
                Partner with us
              </a>
              <a
                href="#refer"
                className="px-4 py-2 rounded-full border border-brand-700 text-brand-900 text-sm font-medium hover:bg-brand-50 transition-colors"
              >
                Refer a child or family
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Donate */}
      <section id="donate" className="bg-white py-14 md:py-20 border-t border-brand-900/10 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Lawful resource mobilisation"
            title="Donate to support care and reintegration"
            className="mb-8"
          />
          <DonationPanel />
        </div>
      </section>

      <WaveDivider from="white" to="brand" />

      {/* Volunteer */}
      <section id="volunteer" className="bg-brand-50 py-14 md:py-20 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <SectionHeading
              eyebrow="Give your skills"
              title="Apply to volunteer"
              description="We welcome teachers, counsellors, social workers, mentors, and community organisers ready to complete safeguarding orientation and vetting."
            />
            <Button to="/volunteer" variant="secondary" className="self-start md:self-auto shrink-0">
              View volunteer work &amp; vetting
            </Button>
          </div>
          <Card className="p-6 md:p-8">
            <VolunteerForm />
          </Card>
        </div>
      </section>

      <WaveDivider from="brand" to="cream" flip />

      {/* Partner */}
      <section id="partner" className="bg-cream py-14 md:py-20 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Institutional collaboration"
            title="Partner with us"
            description="Churches, schools, NGOs, health clinics, and businesses across Kisii County can collaborate on education support, caregiver livelihoods, and awareness."
            className="mb-8"
          />
          <Card className="p-6 md:p-8">
            <PartnerForm />
          </Card>
        </div>
      </section>

      <WaveDivider from="cream" to="white" />

      {/* Refer a child or family */}
      <section id="refer" className="bg-white py-14 md:py-20 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Card className="bg-brand-50/70 p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-ink-900">Refer a child or family for support</h2>
                <p className="mt-2 text-base text-ink-700 leading-relaxed">
                  If you are a teacher, pastor, local leader, neighbour, or caregiver concerned about a child’s safety or a family in crisis in Kisii County, please submit a confidential referral. If a child is in immediate danger, contact emergency services or Childline Kenya on 116 first.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button to="/contact" variant="primary">
                    Contact our team
                  </Button>
                  <Button to="/safeguarding" variant="secondary">
                    Read Article 9 safeguarding rules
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
