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
import { impactStats } from '../content/stats';
import { approachSteps } from '../content/reintegration';
import { memberInstitutions } from '../content/members';
import { anonymisedStories } from '../content/stories';
import { Hero } from '../components/Hero';
import { WaveDivider } from '../components/WaveDivider';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { IconCard } from '../components/IconCard';
import { Timeline } from '../components/Timeline';
import { StatCounter } from '../components/StatCounter';
import { InstitutionCard } from '../components/InstitutionCard';
import { StoryCarousel } from '../components/StoryCarousel';
import { PartnersStrip } from '../components/PartnersStrip';
import { CTASection } from '../components/CTASection';
import { NewsletterForm } from '../components/NewsletterForm';
import { MotionSection } from '../components/MotionSection';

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
    { label: t.trustStrip.registered, detail: 'County CCI coalition', icon: FileCheck2 },
    { label: t.trustStrip.safeguarding, detail: 'Article 9 zero tolerance', icon: ShieldCheck },
    { label: t.trustStrip.reporting, detail: 'Annual transparency', icon: Eye },
    { label: t.trustStrip.community, detail: 'Kisii Central rooted', icon: Users },
  ];

  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Trust Strip */}
      <section aria-label="Coalition commitments" className="bg-white border-y border-brand-900/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{item.label}</p>
                    <p className="text-xs text-ink-500">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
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
                Based in Kisii Central, we bring member institutions, statutory Children’s Services, families, schools, and local partners together around one shared goal: a safe, caring, and inclusive community where every child can grow, learn, and thrive.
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeCapabilities.map((cap, idx) => (
              <IconCard
                key={cap.title}
                icon={cap.icon}
                title={cap.title}
                description={cap.description}
                indexLabel={`0${idx + 1}`}
              />
            ))}
          </div>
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

      <WaveDivider from="brand" to="cream" />

      {/* 6. Impact Counters */}
      <section className="bg-cream py-16 md:py-20">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Transparent tracking"
            title={t.sections.impact}
            description="Figures below are configurable in /src/content/stats.ts and marked clearly until verified coalition records are published."
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStats.map((stat) => (
              <StatCounter key={stat.id} stat={stat} />
            ))}
          </div>
        </MotionSection>
      </section>

      <WaveDivider from="cream" to="white" flip />

      {/* 7. Member Institutions Preview */}
      <section className="bg-white py-16 md:py-20">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Registered directory (Sample placeholders)"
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {memberInstitutions.slice(0, 3).map((inst) => (
              <InstitutionCard key={inst.slug} institution={inst} />
            ))}
          </div>
        </MotionSection>
      </section>

      <WaveDivider from="white" to="brand" />

      {/* 8. Stories */}
      <section className="bg-brand-50 py-16 md:py-20">
        <MotionSection className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeading
            align="center"
            eyebrow="Anonymised & consent-led"
            title={t.sections.stories}
            description="To protect children’s privacy and dignity, no names, schools, or identifying details are ever published."
            className="mb-10"
          />
          <StoryCarousel stories={anonymisedStories} />
        </MotionSection>
      </section>

      <WaveDivider from="brand" to="cream" flip />

      {/* 9. Get Involved Band */}
      <section className="bg-cream py-16 md:py-20">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            align="center"
            eyebrow="Join the coalition’s work"
            title={t.sections.getInvolved}
            description="Every contribution, vetted volunteer hour, and institutional partnership strengthens family-based care across Kisii."
            className="mb-10"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <IconCard
              icon={<HandHeart className="w-5 h-5" aria-hidden="true" />}
              title="Donate"
              description="Support school supplies, caregiver workshops, and safe family reintegration follow-up."
              footer={
                <Button to="/get-involved#donate" variant="donate" className="w-full">
                  Give to Kicchi-Care
                </Button>
              }
            />
            <IconCard
              icon={<HeartHandshake className="w-5 h-5" aria-hidden="true" />}
              title="Volunteer"
              description="Offer vetted professional, mentoring, educational, or administrative support."
              footer={
                <Button to="/get-involved#volunteer" variant="primary" className="w-full">
                  Apply to volunteer
                </Button>
              }
            />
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
          </div>
        </MotionSection>
      </section>

      <WaveDivider from="cream" to="white" />

      {/* 10. Partners Strip */}
      <section className="bg-white py-16 md:py-20">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            align="center"
            eyebrow="Collaborative network (Placeholders)"
            title={t.sections.partners}
            className="mb-10"
          />
          <PartnersStrip />
        </MotionSection>
      </section>

      {/* 12. Final CTA Band with Newsletter */}
      <CTASection
        title={t.sections.newsletterTitle}
        description={t.sections.newsletterSubtitle}
      >
        <NewsletterForm />
      </CTASection>
    </>
  );
}
