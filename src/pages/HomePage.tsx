import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  FileCheck2,
  Eye,
  Users,
  Home as HomeIcon,
  SearchCheck,
  ClipboardCheck,
  GraduationCap,
  Megaphone,
  ArrowRight,
  Building2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../lib/usePageMeta';
import { responsiveSrcSets, siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { coalitionStats } from '../content/stats';
import { approachSteps } from '../content/reintegration';
import { memberInstitutions } from '../content/members';
import { Hero } from '../components/Hero';
import { SectionHeading } from '../components/SectionHeading';
import { Accordion } from '../components/Accordion';
import { Button } from '../components/Button';
import { Timeline } from '../components/Timeline';
import { InstitutionCard } from '../components/InstitutionCard';
import { NewsletterForm } from '../components/NewsletterForm';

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
  const [anchorStat, ...supportingStats] = coalitionStats.filter((stat) => stat.value !== null);

  return (
    <>
      {/* 1. Full-Bleed Hero */}
      <Hero />

      {/* 2. Overlapping Trust Strip */}
      <section aria-label="Coalition commitments" className="relative z-20 -mt-10 md:-mt-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl border border-brand-900/10 shadow-xl px-6 py-6 md:px-8 md:py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-brand-900/10">
            {trustItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-start gap-3.5 ${
                    idx > 0 ? 'lg:pl-6' : ''
                  } ${idx < trustItems.length - 1 ? 'lg:pr-6' : ''}`}
                >
                  <div className="w-11 h-11 rounded-xl bg-sand-100 text-brand-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink-900 leading-snug">{item.label}</p>
                    <p className="text-sm text-ink-600 mt-0.5 leading-snug">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Who We Are + Fraunces Pull-Quote */}
      <section className="bg-cream pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeading
              align="center"
              eyebrow="Community-based, non-profit coalition"
              title={t.sections.whoWeAre}
              description={siteConfig.coalitionSummary}
            />
            <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed">
              Co-founded by Kisii County Charitable Children’s Institutions (CCIs) Managers and registered under the Community Group Registration Act ({siteConfig.registrationDetails.registrationNo}), KICCHI-Care brings member institutions, statutory Children’s Services, families, schools, and local partners across Kisii County together so every child can grow, learn, and thrive.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/about" variant="primary">
                About the coalition
              </Button>
              <Button to="/safeguarding" variant="secondary">
                Read our safeguarding commitment
              </Button>
            </div>
          </div>

          {/* Editorial Fraunces Pull-Quote for Vision & Mission */}
          <div className="mt-16 md:mt-20 rounded-2xl bg-sand-100 border border-brand-900/10 p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 border-l-2 border-clay-600 pl-5 md:pl-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay-600 mb-3">
                Our Vision
              </p>
              <blockquote className="font-[var(--font-display)] italic text-[clamp(1.5rem,2.6vw,2.25rem)] text-ink-900 leading-[1.26]">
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
        </div>
      </section>

      {/* 4. Deep Emerald Full-Width Coalition Reach & Where Your Gift Goes Band */}
      <section aria-label="Coalition reach and resource stewardship" className="bg-brand-950 text-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {anchorStat && (
            <div className="pb-14 md:pb-16 border-b border-white/15">
              <SectionHeading
                tone="dark"
                eyebrow="Verified coalition reach"
                title={t.sections.impact}
                description="Figures backed by our published directory and registered CBO governance records. Resident child counts are withheld under Article 9 safeguarding policy."
                className="mb-12"
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-5 lg:border-r lg:border-white/15 lg:pr-10">
                  <p className="font-[var(--font-display)] text-[clamp(4rem,7vw,5.75rem)] font-medium text-white leading-none tabular-nums">
                    {anchorStat.value}
                    {anchorStat.suffix}
                  </p>
                  <p className="mt-4 text-xl font-semibold text-sand-100">{anchorStat.label}</p>
                  <p className="mt-2 text-sm md:text-base text-sand-200 leading-relaxed">
                    {anchorStat.detail}
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
                  {supportingStats.map((stat) => (
                    <div key={stat.id}>
                      <p className="font-[var(--font-display)] text-4xl font-medium text-sand-100 leading-none tabular-nums">
                        {stat.value}
                        {stat.suffix}
                      </p>
                      <p className="mt-3 text-base font-semibold text-white">{stat.label}</p>
                      <p className="mt-1.5 text-sm text-sand-200 leading-relaxed">{stat.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Where your gift goes */}
          <div className="pt-14 md:pt-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sand-200 mb-3">
                  Transparent stewardship · KCB Treasury
                </p>
                <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium text-white leading-[1.15]">
                  Where your gift goes
                </h2>
                <p className="mt-3 text-base text-sand-100/90 max-w-2xl leading-relaxed">
                  Every contribution deposited via M-Pesa Paybill 522522 or KCB Bank Kisii Branch funds four core programme priorities overseen by the Executive Committee.
                </p>
              </div>
              <Button to="/get-involved#donate" variant="donate" className="self-start md:self-auto shrink-0">
                Support coalition care
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {siteConfig.giftAllocations.map((allocation, idx) => (
                <div
                  key={allocation.title}
                  className="rounded-2xl bg-brand-900/80 border border-white/15 p-6 flex flex-col"
                >
                  <span className="font-[var(--font-display)] text-2xl font-medium text-sand-200 tabular-nums mb-3">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-medium text-white leading-snug mb-2">
                    {allocation.title}
                  </h3>
                  <p className="text-sm text-sand-100/90 leading-relaxed flex-1">
                    {allocation.summary}
                  </p>
                  <Link
                    to={allocation.programmeLink}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sand-100 hover:text-white hover:underline underline-offset-4"
                  >
                    <span>See programme details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. What We Do — Warm Sand Ground with Editorial Numbered List */}
      <section className="bg-sand-100 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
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

          <div className="divide-y divide-brand-900/15 border-y border-brand-900/15">
            {homeCapabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="py-6 md:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center transition-colors hover:bg-cream/80 px-2 md:px-4 -mx-2 md:-mx-4 rounded-xl"
                >
                  <div className="md:col-span-2 flex items-center gap-4">
                    <span className="font-[var(--font-display)] text-2xl md:text-3xl font-medium text-brand-700 tabular-nums">
                      {cap.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white text-brand-700 border border-brand-900/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="md:col-span-4 text-xl font-medium text-ink-900 leading-snug">
                    {cap.title}
                  </h3>
                  <p className="md:col-span-6 text-sm md:text-base text-ink-700 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Community Stewardship Landscape Break with Clean Figcaption */}
      <section aria-label="Community stewardship across Kisii highlands" className="bg-white border-y border-brand-900/10">
        <figure>
          <div className="relative h-[320px] md:h-[420px] overflow-hidden bg-brand-950">
            <img
              src={siteImages.caregiversGarden}
              srcSet={responsiveSrcSets[siteImages.caregiversGarden]}
              sizes="100vw"
              alt="Illustrative view of caregivers and community members tending green garden beds in Kisii County"
              width={1376}
              height={768}
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-brand-950/88 via-brand-950/32 to-transparent pointer-events-none"
            />
            <div className="absolute inset-x-0 bottom-0 z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-8 md:pb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sand-200 mb-2">
                Community stewardship · Kisii County
              </p>
              <p className="font-[var(--font-display)] text-xl md:text-3xl text-white max-w-2xl leading-snug">
                Empowering households, parishes, and caregivers so children grow up rooted in their own communities.
              </p>
            </div>
          </div>
          <figcaption className="max-w-7xl mx-auto px-4 sm:px-6 py-3 text-sm text-ink-600">
            Illustrative scene of household nutrition and caregiver support in Kisii County, pending local documentary photography under Article 9 consent rules.
          </figcaption>
        </figure>
      </section>

      {/* 7. Our Approach (Editorial 4-step columns) */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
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
        </div>
      </section>

      {/* 8. Member Institutions Directory Preview */}
      <section className="bg-sand-100 py-20 md:py-28 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Registered directory · Kisii County"
              title={t.sections.membersPreview}
              description="Explore registered Kisii County Charitable Children’s Institutions collaborating under shared safeguarding standards."
            />
            <Link
              to="/members"
              className="inline-flex items-center gap-2 text-base font-semibold text-brand-700 hover:text-brand-900 sm:whitespace-nowrap"
            >
              View all member institutions
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {memberInstitutions.map((inst) => (
              <InstitutionCard key={inst.slug} institution={inst} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Statutory & Community Partners + Donor / Referrer FAQ */}
      <section className="bg-white py-20 md:py-28 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
          <div>
            <SectionHeading
              eyebrow="Statutory alignment & grassroots collaboration"
              title={t.sections.partners}
              description="KICCHI-Care operates alongside Kisii County statutory offices, local schools, churches, and health volunteers—never in isolation."
              className="mb-10"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {siteConfig.statutoryAndCommunityPartners.map((partner) => (
                <div
                  key={partner.name}
                  className="rounded-2xl bg-cream border border-brand-900/10 p-5 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-sand-100 text-brand-700 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-700">
                      {partner.abbr}
                    </p>
                    <h3 className="text-base font-semibold text-ink-900 mt-1 leading-snug">
                      {partner.name}
                    </h3>
                    <p className="text-sm text-ink-600 mt-1 leading-relaxed">{partner.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-14 border-t border-brand-900/10">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Accountability & referrals"
                title="Questions from donors and referrers"
                description="Clear answers on treasury controls, child privacy rules, monthly stewardship, and how to refer a family in need."
              />
              <div className="mt-7 flex flex-wrap gap-3">
                <Button to="/resources" variant="primary">
                  Governance &amp; downloads
                </Button>
                <Button to="/report" variant="secondary">
                  Report a concern
                </Button>
              </div>
            </div>
            <div className="lg:col-span-7">
              <Accordion items={siteConfig.donorAndReferrerFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 10. Newsletter Section (Warm Cream Ground Above Signature Kitenge Footer) */}
      <section className="bg-cream py-20 md:py-24 border-t border-brand-900/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
            Coalition updates · Zero spam
          </p>
          <h2 className="text-[clamp(1.85rem,3.3vw,2.75rem)] font-medium text-ink-900 leading-[1.12]">
            {t.sections.newsletterTitle}
          </h2>
          <p className="mt-4 text-base md:text-lg text-ink-700 max-w-2xl mx-auto leading-relaxed">
            {t.sections.newsletterSubtitle}
          </p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
