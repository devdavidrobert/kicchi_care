import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  FileCheck2,
  Eye,
  Users,
  HeartHandshake,
  Home as HomeIcon,
  SearchCheck,
  ClipboardCheck,
  GraduationCap,
  Megaphone,
  ArrowRight,
  HandHeart,
  Handshake,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../lib/usePageMeta';
import { siteConfig } from '../content/siteConfig';
import { approachSteps } from '../content/reintegration';
import { memberInstitutions } from '../content/members';
import { Hero } from '../components/Hero';
import { WaveDivider } from '../components/WaveDivider';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { IconCard } from '../components/IconCard';
import { Timeline } from '../components/Timeline';
import { InstitutionCard } from '../components/InstitutionCard';
import { CTASection } from '../components/CTASection';
import { NewsletterForm } from '../components/NewsletterForm';
import { MotionItem, MotionSection, MotionStagger } from '../components/MotionSection';

const homeCapabilities = [
  {
    title: 'Care and protection',
    description:
      'Safe temporary care for children experiencing neglect, abuse, bereavement, or immediate risk of harm.',
    icon: <ShieldCheck className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Alternative care',
    description:
      'Supporting kinship, foster, and guardianship pathways overseen by authorised child protection professionals.',
    icon: <HomeIcon className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Family tracing and reunification',
    description:
      'Careful tracing, family mediation, and home safety assessments prior to welcoming a child back home.',
    icon: <SearchCheck className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Reintegration follow-up',
    description:
      'Scheduled post-placement visits, caregiver guidance, and household referrals so transitions last.',
    icon: <ClipboardCheck className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Education and life skills',
    description:
      'School continuity, scholastic materials, health referrals, and age-appropriate mentorship.',
    icon: <GraduationCap className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Community awareness',
    description:
      'Working with schools, parishes, and local leaders in Kisii County to prevent avoidable family separation.',
    icon: <Megaphone className="w-5 h-5" aria-hidden="true" />,
  },
];

export function HomePage() {
  const { t } = useLanguage();
  usePageMeta(
    'Care, Reform and Family Reintegration in Kisii',
    'A coalition of registered Kisii County Children Charitable Institutions supporting care, protection, alternative care, and family reintegration.'
  );

  const trustItems = [
    { label: t.trustStrip.registered, detail: 'CBO Reg. DSD/45/267/02/261519', icon: FileCheck2 },
    { label: t.trustStrip.safeguarding, detail: 'Article 9 zero tolerance', icon: ShieldCheck },
    { label: t.trustStrip.reporting, detail: 'Accountable governance', icon: Eye },
    { label: t.trustStrip.community, detail: 'Kisii Town · Kisii County', icon: Users },
  ];

  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Trust Strip */}
      <section aria-label="Coalition commitments" className="bg-white border-y border-brand-900/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <MotionStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.06}>
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <MotionItem key={item.label} className="flex items-center gap-3.5 group">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:scale-105">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{item.label}</p>
                    <p className="text-xs text-ink-500">{item.detail}</p>
                  </div>
                </MotionItem>
              );
            })}
          </MotionStagger>
        </div>
      </section>

      {/* 3. Who We Are */}
      <section className="bg-cream py-16 md:py-20">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Community-based, non-profit coalition"
                title={t.sections.whoWeAre}
                description={siteConfig.coalitionSummary}
              />
              <p className="mt-4 text-base text-ink-700 leading-relaxed max-w-2xl">
                Co-founded by Kisii County Charitable Children’s Institutions (CCIs) Managers and registered under the Community Group Registration Act ({siteConfig.registrationDetails.registrationNo}), KICCHI-Care brings member institutions, statutory Children’s Services, families, schools, and local partners across Kisii County together so every child can grow, learn, and thrive.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Button to="/about" variant="primary">
                  About the coalition
                </Button>
                <Button to="/safeguarding" variant="ghost">
                  Read our safeguarding commitment
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-brand-900/10 p-6 md:p-8 shadow-sm space-y-5">
                <div>
                  <p className="text-xs font-semibold text-brand-700 mb-1">Our Vision</p>
                  <p className="font-[var(--font-display)] text-lg text-ink-900 leading-snug">
                    {siteConfig.vision}
                  </p>
                </div>
                <div className="pt-4 border-t border-brand-900/10">
                  <p className="text-xs font-semibold text-brand-700 mb-1">Our Mission</p>
                  <p className="text-sm text-ink-700 leading-relaxed">
                    {siteConfig.mission}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>
      </section>

      <WaveDivider from="cream" to="white" />

      {/* 4. What We Do */}
      <section className="bg-white py-16 md:py-20">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Coalition programmes"
              title={t.sections.whatWeDo}
              description="Practical, coordinated services that safeguard children today while strengthening families for the long term."
            />
            <Button to="/programmes" variant="secondary" className="self-start md:self-auto">
              Explore all programmes
            </Button>
          </div>
          <MotionStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeCapabilities.map((cap, idx) => (
              <MotionItem key={cap.title} className="h-full">
                <IconCard
                  icon={cap.icon}
                  title={cap.title}
                  description={cap.description}
                  indexLabel={`0${idx + 1}`}
                />
              </MotionItem>
            ))}
          </MotionStagger>
        </MotionSection>
      </section>

      <WaveDivider from="white" to="brand" flip />

      {/* 5. Our Approach (4-step timeline) */}
      <section className="bg-brand-50 py-16 md:py-20">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Family first · Institutional care as temporary last resort"
              title={t.sections.ourApproach}
              description="Every placement and reunification decision follows Kenyan law and is made jointly with authorised Children’s Services."
            />
            <Button to="/reintegration" variant="primary" className="self-start md:self-auto">
              How reintegration works
            </Button>
          </div>
          <Timeline steps={approachSteps} />
        </MotionSection>
      </section>

      <WaveDivider from="brand" to="white" />

      {/* 6. Member Institutions */}
      <section className="bg-white py-16 md:py-20">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Registered directory · Kisii County"
              title={t.sections.membersPreview}
              description="Explore registered Kisii County Charitable Children’s Institutions collaborating under shared safeguarding standards."
            />
            <Link
              to="/members"
              className="inline-flex items-center gap-2 text-base font-semibold text-brand-700 hover:text-brand-900 whitespace-nowrap"
            >
              View all member institutions
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <MotionStagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {memberInstitutions.map((inst) => (
              <MotionItem key={inst.slug} className="h-full">
                <InstitutionCard institution={inst} />
              </MotionItem>
            ))}
          </MotionStagger>
        </MotionSection>
      </section>

      <WaveDivider from="white" to="cream" flip />

      {/* 7. Get Involved Band */}
      <section className="relative bg-cream py-16 md:py-20 overflow-hidden">
        <img
          src="/src/assets/images/home_care_community_1796001023741.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cream/88 pointer-events-none"
        />
        <MotionSection className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            align="center"
            eyebrow="Join the coalition’s work"
            title={t.sections.getInvolved}
            description="Every contribution, vetted volunteer hour, and institutional partnership strengthens family-based care across Kisii."
            className="mb-10"
          />
          <MotionStagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MotionItem className="h-full">
              <IconCard
                icon={<HandHeart className="w-5 h-5" aria-hidden="true" />}
                title="Donate"
                description="Support school supplies, caregiver workshops, and safe family reintegration follow-up."
                footer={
                  <Button to="/get-involved#donate" variant="donate" className="w-full">
                    Give to KICCHI-Care
                  </Button>
                }
              />
            </MotionItem>
            <MotionItem className="h-full">
              <IconCard
                icon={<HeartHandshake className="w-5 h-5" aria-hidden="true" />}
                title="Volunteer"
                description="Offer vetted professional, mentoring, educational, or administrative support."
                footer={
                  <Button to="/volunteer" variant="primary" className="w-full">
                    Apply to volunteer
                  </Button>
                }
              />
            </MotionItem>
            <MotionItem className="h-full">
              <IconCard
                icon={<Handshake className="w-5 h-5" aria-hidden="true" />}
                title="Partner with us"
                description="Churches, schools, NGOs, and businesses collaborating for child safety in Kisii."
                footer={
                  <Button to="/get-involved#partner" variant="secondary" className="w-full">
                    Explore partnerships
                  </Button>
                }
              />
            </MotionItem>
          </MotionStagger>
        </MotionSection>
      </section>

      {/* 8. Final CTA Band with Newsletter */}
      <CTASection
        title={t.sections.newsletterTitle}
        description={t.sections.newsletterSubtitle}
      >
        <NewsletterForm />
      </CTASection>
    </>
  );
}
