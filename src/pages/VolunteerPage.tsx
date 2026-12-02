import { useState } from 'react';
import {
  BookOpen,
  Briefcase,
  ClipboardCheck,
  FileCheck2,
  HeartHandshake,
  Phone,
  Mail,
  ShieldCheck,
  Stethoscope,
  Users,
  Wrench,
  ChevronDown,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/usePageMeta';
import { siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { IconCard } from '../components/IconCard';
import { VolunteerForm } from '../components/VolunteerForm';
import { PageBackdrop } from '../components/PageBackdrop';

const volunteerAreas = [
  {
    title: 'Education & Academic Mentorship',
    description:
      'Support homework clubs, literacy, numeracy, exam revision, and age-appropriate mentorship for children in member homes and reintegrated families.',
    icon: <BookOpen className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Psychosocial & Pastoral Support',
    description:
      'Qualified counsellors, chaplains, and social work volunteers partner with staff to offer supervised trauma-informed care and caregiver support.',
    icon: <HeartHandshake className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Community & Family Outreach',
    description:
      'Assist social workers with caregiver workshops, child-protection awareness in schools and parishes, and community reintegration follow-up.',
    icon: <Users className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Health, Nutrition & Recreation',
    description:
      'Licensed nurses, nutritionists, and vetted sports or creative arts coaches supporting preventive health education and safe recreation.',
    icon: <Stethoscope className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Administration & Recordkeeping',
    description:
      'Strengthen member CCIs with bookkeeping, grant reporting, ICT support, and organised statutory compliance documentation.',
    icon: <Briefcase className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Vocational & Livelihood Skills',
    description:
      'Share practical trades such as agribusiness, tailoring, carpentry, or small-business skills with older youth and reintegrating caregivers.',
    icon: <Wrench className="w-5 h-5" aria-hidden="true" />,
  },
];

const vettingSteps = [
  {
    step: '01',
    title: 'Submit your application',
    description:
      'Share your skills, availability, and motivation below, and acknowledge our mandatory child-protection requirement.',
  },
  {
    step: '02',
    title: 'Reference & background vetting',
    description:
      'Our volunteer coordinator verifies references, identity, and suitability in line with Kenya’s Children Act and Article 9.',
  },
  {
    step: '03',
    title: 'Safeguarding induction',
    description:
      'Complete mandatory safeguarding orientation, confidentiality training, and sign the Coalition Code of Conduct.',
  },
  {
    step: '04',
    title: 'Supervised placement',
    description:
      'Serve alongside experienced social workers and CCI managers across Kisii County, with regular check-ins and support.',
  },
];

export function VolunteerPage() {
  usePageMeta(
    'Volunteer With KICCHI CARE',
    'Learn about vetted volunteer opportunities, safeguarding requirements, and how to apply to volunteer with KICCHI CARE member institutions in Kisii County.'
  );
  const [showAllAreas, setShowAllAreas] = useState(false);

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-14 pb-16 md:py-22">
        <PageBackdrop src={siteImages.hillsPanorama} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Volunteer' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
              Vetted service · Article 9 child safeguarding
            </p>
            <h1 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium text-ink-900 leading-[1.08]">
              Volunteer with KICCHI CARE in Kisii County
            </h1>
            <p className="mt-4 text-base md:text-lg text-ink-700 leading-relaxed">
              Teachers, social workers, counsellors, healthcare professionals, administrators, and skilled community members play a vital role alongside our member Charitable Children’s Institutions in protecting children and supporting safe family reintegration.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#apply"
                className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold bg-brand-600 text-white hover:bg-brand-700 transition-colors"
              >
                Go to application form
              </a>
              <Link
                to="/safeguarding"
                className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium border border-brand-700 text-brand-900 hover:bg-sand-100 transition-colors"
              >
                Read safeguarding policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Volunteer Work */}
      <section className="bg-white py-10 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Where your skills help most"
            title="Areas of volunteer work"
            description="Volunteering with KICCHI CARE is structured around practical, supervised support that strengthens residential care standards and family-based transitions."
            className="mb-7 md:mb-10"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {volunteerAreas.map((area, idx) => (
              <div key={area.title} className={!showAllAreas && idx >= 3 ? 'hidden sm:block h-full' : 'h-full'}>
                <IconCard
                  icon={area.icon}
                  title={area.title}
                  description={area.description}
                  indexLabel={`0${idx + 1}`}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 sm:hidden">
            <button
              type="button"
              onClick={() => setShowAllAreas((prev) => !prev)}
              aria-expanded={showAllAreas}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-4 cursor-pointer min-h-[36px]"
            >
              <span>{showAllAreas ? 'Show fewer areas' : `Show all ${volunteerAreas.length} volunteer areas`}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${showAllAreas ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>

      {/* Onboarding & Safeguarding Standards */}
      <section className="bg-sand-100 py-10 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Safety first"
            title="How volunteer vetting and placement work"
            description="Every volunteer completes background checks and Article 9 safeguarding orientation before engaging with children or families."
            className="mb-8 md:mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            {vettingSteps.map((item) => (
              <div key={item.step} className="h-full">
                <div className="border-t-2 border-brand-900/15 pt-4 sm:pt-5 flex flex-col h-full">
                  <div className="flex items-baseline gap-2.5 sm:block mb-1.5 sm:mb-0">
                    <span className="font-[var(--font-display)] text-2xl sm:text-3xl font-medium text-brand-700 tabular-nums sm:mb-3 sm:block shrink-0">
                      {item.step}
                    </span>
                    <h3 className="text-lg font-medium text-ink-900 sm:mb-2">{item.title}</h3>
                  </div>
                  <p className="text-sm text-ink-700 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Application Form */}
      <section id="apply" className="bg-white py-12 md:py-24 border-t border-brand-900/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 space-y-5">
              <SectionHeading
                eyebrow="Volunteer application"
                title="Apply to serve"
                description="Complete the application form to offer your time and expertise across KICCHI CARE programmes in Kisii County."
              />

              <Card className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-medium text-ink-900">Mandatory vetting</h3>
                    <p className="mt-1 text-sm text-ink-700 leading-relaxed">
                      Zero tolerance for abuse, exploitation, or unauthorised photography. Signed Code of Conduct and reference verification are required before placement.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FileCheck2 className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-medium text-ink-900">Flexible schedules</h3>
                    <p className="mt-1 text-sm text-ink-700 leading-relaxed">
                      Options include weekend mentoring, scheduled school-holiday workshops, weekday professional support, or advisory assistance.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ClipboardCheck className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-medium text-ink-900">Coordinated placements</h3>
                    <p className="mt-1 text-sm text-ink-700 leading-relaxed">
                      Placements are matched with registered member CCIs based on child welfare priorities and your training.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-sand-100 p-6 space-y-2.5 text-sm">
                <p className="text-sm font-semibold text-ink-900">Questions before applying?</p>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline underline-offset-4"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline underline-offset-4 break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </Card>
            </div>

            <div className="lg:col-span-8">
              <Card className="p-6 md:p-8">
                <h2 className="text-2xl font-medium text-ink-900 mb-5">Volunteer Application Form</h2>
                <VolunteerForm />
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
