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
import { siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { coalitionStats } from '../content/stats';
import { approachSteps } from '../content/reintegration';
import { memberInstitutions } from '../content/members';
import { Hero } from '../components/Hero';
import { KitengeDivider } from '../components/KitengeDivider';
import { CountUpNumber } from '../components/CountUpNumber';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { Timeline } from '../components/Timeline';
import { InstitutionCard } from '../components/InstitutionCard';
import { CTASection } from '../components/CTASection';
import { NewsletterForm } from '../components/NewsletterForm';
import { MotionItem, MotionSection, MotionStagger } from '../components/MotionSection';

const homeCapabilities = [
  {
    number: '01',
    title: 'Care and protection',
    description:
      'Safe temporary care for children experiencing neglect, abuse, bereavement, or immediate risk of harm.',
    icon: ShieldCheck,
  },
  {
    number: '02',
    title: 'Alternative care',
    description:
      'Supporting kinship, foster, and guardianship pathways overseen by authorised child protection professionals.',
    icon: HomeIcon,
  },
  {
    number: '03',
    title: 'Family tracing and reunification',
    description:
      'Careful tracing, family mediation, and home safety assessments prior to welcoming a child back home.',
    icon: SearchCheck,
  },
  {
    number: '04',
    title: 'Reintegration follow-up',
    description:
      'Scheduled post-placement visits, caregiver guidance, and household referrals so transitions last.',
    icon: ClipboardCheck,
  },
  {
    number: '05',
    title: 'Education and life skills',
    description:
      'School continuity, scholastic materials, health referrals, and age-appropriate mentorship.',
    icon: GraduationCap,
  },
  {
    number: '06',
    title: 'Community awareness',
    description:
      'Working with schools, parishes, and local leaders in Kisii County to prevent avoidable family separation.',
    icon: Megaphone,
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
  const publishedStats = coalitionStats.filter((stat) => stat.value !== null);

  return (
    <>
      {/* 1. Confident Full-Bleed Hero */}
      <Hero />

      {/* 2. Overlapping Trust Strip */}
      <section aria-label="Coalition commitments" className="relative z-20 -mt-10 md:-mt-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl border border-brand-900/10 shadow-xl px-6 py-6 md:px-8 md:py-7">
          <MotionStagger
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-brand-900/10"
            staggerDelay={0.06}
          >
            {trustItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionItem
                  key={item.label}
                  className={`flex items-center gap-3.5 group ${
                    idx > 0 ? 'lg:pl-6' : ''
                  } ${idx < trustItems.length - 1 ? 'lg:pr-6' : ''}`}
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:scale-105">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink-900 leading-snug">{item.label}</p>
                    <p className="text-xs text-ink-500 mt-0.5 truncate">{item.detail}</p>
                  </div>
                </MotionItem>
              );
            })}
          </MotionStagger>
        </div>
      </section>

      {/* 3. Who We Are + Editorial Documentary Feature + Fraunces Pull-Quote */}
      <section className="bg-cream pt-16 pb-20 md:pt-24 md:pb-28">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Community-based, non-profit coalition"
                title={t.sections.whoWeAre}
                description={siteConfig.coalitionSummary}
              />
              <p className="mt-5 text-base text-ink-700 leading-relaxed max-w-xl">
                Co-founded by Kisii County Charitable Children’s Institutions (CCIs) Managers and registered under the Community Group Registration Act ({siteConfig.registrationDetails.registrationNo}), KICCHI-Care brings member institutions, statutory Children’s Services, families, schools, and local partners across Kisii County together so every child can grow, learn, and thrive.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/about" variant="primary">
                  About the coalition
                </Button>
                <Button to="/safeguarding" variant="ghost">
                  Read our safeguarding commitment
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="space-y-3">
                <div className="overflow-hidden rounded-2xl border border-brand-900/10 shadow-md bg-white">
                  <img
                    src={siteImages.communityMeeting}
                    alt="Kenyan social workers and community elders reviewing child protection plans around a table in Kisii County"
                    width={1080}
                    height={810}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover object-center"
                  />
                </div>
                <figcaption className="text-xs text-ink-500 italic">
                  Joint case coordination between member CCI managers, social workers, and community leaders in Kisii County.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Editorial Fraunces Pull-Quote for Vision & Mission */}
          <div className="mt-16 md:mt-20 pt-12 md:pt-14 border-t border-brand-900/15 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
                Our Vision
              </p>
              <blockquote className="font-[var(--font-display)] italic text-[clamp(1.5rem,2.6vw,2.25rem)] text-ink-900 leading-[1.28]">
                “{siteConfig.vision}”
              </blockquote>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-brand-900/15 lg:pl-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
                Our Mission
              </p>
              <p className="text-base md:text-lg text-ink-700 leading-relaxed">
                {siteConfig.mission}
              </p>
            </div>
          </div>
        </MotionSection>
      </section>

      {/* 4. Coalition Reach & Impact Count-Up Strip */}
      {publishedStats.length > 0 && (
        <section aria-label="Coalition reach" className="bg-white py-16 md:py-20 border-y border-brand-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-brand-900/10">
              {publishedStats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`${idx > 0 ? 'lg:pl-8' : ''} ${
                    idx < publishedStats.length - 1 ? 'lg:pr-8' : ''
                  }`}
                >
                  <p className="font-[var(--font-display)] text-[clamp(2.5rem,4vw,3.5rem)] font-semibold text-brand-800 leading-none">
                    <CountUpNumber value={stat.value!} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 text-sm font-semibold text-ink-900">{stat.label}</p>
                  <p className="mt-1 text-xs text-ink-500 leading-relaxed">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. What We Do — Numbered Editorial List with Hairline Dividers */}
      <section className="bg-cream py-20 md:py-28">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Coalition programmes"
              title={t.sections.whatWeDo}
              description="Practical, coordinated services that safeguard children today while strengthening families for the long term."
            />
            <Button to="/programmes" variant="secondary" className="self-start md:self-auto">
              Explore all programmes
            </Button>
          </div>

          <MotionStagger className="divide-y divide-brand-900/12 border-y border-brand-900/12">
            {homeCapabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <MotionItem key={cap.title}>
                  <div className="group py-6 md:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center transition-colors hover:bg-white/70 px-2 md:px-4 -mx-2 md:-mx-4 rounded-xl">
                    <div className="md:col-span-2 flex items-center gap-4">
                      <span className="font-[var(--font-display)] text-2xl md:text-3xl font-semibold text-brand-700 tabular-nums">
                        {cap.number}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="md:col-span-4 text-xl font-semibold text-ink-900 leading-snug">
                      {cap.title}
                    </h3>
                    <p className="md:col-span-6 text-sm md:text-base text-ink-700 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </MotionItem>
              );
            })}
          </MotionStagger>
        </MotionSection>
      </section>

      {/* 6. Crisp Full-Bleed Documentary Section Break */}
      <section aria-label="Community stewardship across Kisii highlands" className="relative h-[340px] md:h-[440px] overflow-hidden bg-brand-900">
        <img
          src={siteImages.caregiversGarden}
          alt="Caregivers and community volunteers tending green vegetable beds in the Kisii County highlands"
          width={1600}
          height={900}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/25 to-transparent pointer-events-none"
        />
        <div className="absolute inset-x-0 bottom-0 z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-8 md:pb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sun-400 mb-2">
            Community stewardship · Kisii County
          </p>
          <p className="font-[var(--font-display)] text-xl md:text-3xl text-white max-w-2xl leading-snug">
            Empowering households, parishes, and caregivers so children grow up rooted in their own communities.
          </p>
        </div>
      </section>

      <KitengeDivider />

      {/* 7. Our Approach (Editorial 4-step columns) */}
      <section className="bg-white py-20 md:py-28">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Family first · Institutional care as temporary last resort"
              title={t.sections.ourApproach}
              accentWord="reintegration"
              description="Every placement and reunification decision follows Kenyan law and is made jointly with authorised Children’s Services."
            />
            <Button to="/reintegration" variant="primary" className="self-start md:self-auto">
              How reintegration works
            </Button>
          </div>
          <Timeline steps={approachSteps} />
        </MotionSection>
      </section>

      {/* 8. Member Institutions — Image-Led Cards */}
      <section className="bg-cream py-20 md:py-28 border-t border-brand-900/10">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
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

          <MotionStagger className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {memberInstitutions.map((inst) => (
              <MotionItem key={inst.slug} className="h-full">
                <InstitutionCard institution={inst} />
              </MotionItem>
            ))}
          </MotionStagger>
        </MotionSection>
      </section>

      {/* 9. Get Involved Band */}
      <section className="bg-white py-20 md:py-28 border-t border-brand-900/10">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            align="center"
            eyebrow="Join the coalition’s work"
            title={t.sections.getInvolved}
            description="Every contribution, vetted volunteer hour, and institutional partnership strengthens family-based care across Kisii."
            className="mb-14"
          />
          <MotionStagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <MotionItem className="h-full">
              <div className="group border-t-2 border-sun-500 pt-6 flex flex-col h-full">
                <div className="w-11 h-11 rounded-xl bg-sun-100 text-sun-600 flex items-center justify-center mb-4">
                  <HandHeart className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-semibold text-ink-900 mb-2.5">Donate</h3>
                <p className="text-sm md:text-base text-ink-700 leading-relaxed flex-1 mb-6">
                  Support school supplies, caregiver workshops, and safe family reintegration follow-up.
                </p>
                <Button to="/get-involved#donate" variant="donate" className="self-start">
                  Give to KICCHI-Care
                </Button>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="group border-t-2 border-brand-600 pt-6 flex flex-col h-full">
                <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center mb-4">
                  <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-semibold text-ink-900 mb-2.5">Volunteer</h3>
                <p className="text-sm md:text-base text-ink-700 leading-relaxed flex-1 mb-6">
                  Offer vetted professional, mentoring, educational, or administrative support.
                </p>
                <Button to="/volunteer" variant="primary" className="self-start">
                  Apply to volunteer
                </Button>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="group border-t-2 border-brand-900/30 pt-6 flex flex-col h-full">
                <div className="w-11 h-11 rounded-xl bg-cream border border-brand-900/10 text-ink-900 flex items-center justify-center mb-4">
                  <Handshake className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-semibold text-ink-900 mb-2.5">Partner with us</h3>
                <p className="text-sm md:text-base text-ink-700 leading-relaxed flex-1 mb-6">
                  Churches, schools, NGOs, and businesses collaborating for child safety in Kisii.
                </p>
                <Button to="/get-involved#partner" variant="secondary" className="self-start">
                  Explore partnerships
                </Button>
              </div>
            </MotionItem>
          </MotionStagger>
        </MotionSection>
      </section>

      {/* 10. Final CTA Band with Newsletter */}
      <CTASection
        title={t.sections.newsletterTitle}
        description={t.sections.newsletterSubtitle}
      >
        <NewsletterForm />
      </CTASection>
    </>
  );
}
