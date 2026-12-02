import { lazy, Suspense, useEffect, useRef, useState } from 'react';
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
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import { useMediaQuery } from '../lib/useMediaQuery';
import { useShaderEligibility } from '../lib/useShaderEligibility';
import { cn } from '../lib/utils';
import auroraFrag from '../shaders/aurora.frag?raw';
import contoursFrag from '../shaders/contours.frag?raw';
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

const ShaderBackdrop = lazy(() => import('../components/ShaderBackdrop'));

function LandscapeAuroraLayer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <ShaderBackdrop
      frag={auroraFrag}
      sessionKey="home-stewardship-aurora"
      className={cn(
        'absolute inset-0 h-full w-full transition-opacity duration-500',
        visible ? 'opacity-100' : 'opacity-0'
      )}
    />
  );
}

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
  usePageMeta(
    'Care, Reform and Family Reintegration in Kisii',
    'A coalition of registered Kisii County Children Charitable Institutions supporting care, protection, alternative care, and family reintegration.'
  );

  const trustItems = [
    { label: 'Registered institutions', detail: 'CBO Reg. DSD/45/267/02/261519', icon: FileCheck2 },
    { label: 'Child-safeguarding policy', detail: 'Article 9 zero tolerance', icon: ShieldCheck },
    { label: 'Transparent reporting', detail: 'Accountable governance', icon: Eye },
    { label: 'Community-led coalition', detail: 'Kisii Town · Kisii County', icon: Users },
  ];
  const [anchorStat, ...supportingStats] = coalitionStats.filter((stat) => stat.value !== null);

  const isSm = useMediaQuery('(min-width: 640px)');
  const shaderEligible = useShaderEligibility();
  const stewardshipImgRef = useRef<HTMLImageElement | null>(null);
  const [stewardshipImgLoaded, setStewardshipImgLoaded] = useState(false);

  useEffect(() => {
    if (stewardshipImgRef.current?.complete && stewardshipImgRef.current.naturalWidth > 0) {
      setStewardshipImgLoaded(true);
    }
  }, []);

  const displayedFaqs = isSm
    ? siteConfig.donorAndReferrerFaqs
    : siteConfig.donorAndReferrerFaqs.slice(0, 2);

  const giftTrackRef = useRef<HTMLDivElement>(null);
  const [activeGiftSlide, setActiveGiftSlide] = useState(0);

  const scrollToGiftSlide = (index: number) => {
    const track = giftTrackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(index, siteConfig.giftAllocations.length - 1));
    const slides = track.children;
    const first = slides[0] as HTMLElement | undefined;
    const target = slides[clamped] as HTMLElement | undefined;
    if (!first || !target) return;
    track.scrollTo({
      left: target.offsetLeft - first.offsetLeft,
      behavior: 'smooth',
    });
    setActiveGiftSlide(clamped);
  };

  const handleGiftScroll = () => {
    const track = giftTrackRef.current;
    if (!track || track.children.length === 0) return;
    const first = track.children[0] as HTMLElement;
    const baseOffset = first.offsetLeft;
    let closestIdx = 0;
    let minDist = Infinity;
    for (let i = 0; i < track.children.length; i += 1) {
      const child = track.children[i] as HTMLElement;
      const dist = Math.abs(child.offsetLeft - baseOffset - track.scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    }
    setActiveGiftSlide(closestIdx);
  };

  return (
    <>
      {/* 1. Full-Bleed Hero */}
      <Hero />

      {/* 2. Overlapping Trust Strip */}
      <section aria-label="Coalition commitments" className="relative z-20 -mt-8 md:-mt-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl border border-brand-900/10 shadow-xl px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-0 lg:divide-x lg:divide-brand-900/10">
            {trustItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex flex-col sm:flex-row items-start gap-2 sm:gap-3.5 ${
                    idx > 0 ? 'lg:pl-6' : ''
                  } ${idx < trustItems.length - 1 ? 'lg:pr-6' : ''}`}
                >
                  <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-sand-100 text-brand-700 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 w-full">
                    <p className="text-xs sm:text-sm font-semibold text-ink-900 leading-snug">{item.label}</p>
                    <p
                      className={
                        idx === 0
                          ? 'text-[11px] sm:text-sm text-ink-600 mt-0.5 leading-snug break-all sm:break-normal'
                          : 'hidden sm:block text-sm text-ink-600 mt-0.5 leading-snug'
                      }
                    >
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Who We Are + Fraunces Pull-Quote */}
      <section className="bg-cream py-10 md:pt-24 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeading
              align="center"
              eyebrow="Community-based, non-profit coalition"
              title="Who we are"
              description={siteConfig.coalitionSummary}
            />
            <p className="hidden sm:block mt-5 text-base md:text-lg text-ink-700 leading-relaxed">
              Co-founded by Kisii County Charitable Children’s Institutions (CCIs) Managers and registered under the Community Group Registration Act ({siteConfig.registrationDetails.registrationNo}), KICCHI CARE brings member institutions, statutory Children’s Services, families, schools, and local partners across Kisii County together so every child can grow, learn, and thrive.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
              <Button to="/about" variant="primary">
                About the coalition
              </Button>
              <Button to="/safeguarding" variant="secondary">
                Safeguarding policy
              </Button>
            </div>
          </div>

          {/* Editorial Fraunces Pull-Quote for Vision & Mission */}
          <div className="mt-8 md:mt-20 rounded-2xl bg-sand-100 border border-brand-900/10 p-5 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-start">
            <div className="lg:col-span-7 border-l-2 border-clay-600 pl-4 md:pl-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay-600 mb-2 sm:mb-3">
                Our Vision
              </p>
              <blockquote className="font-[var(--font-display)] italic text-[clamp(1.35rem,2.6vw,2.25rem)] text-ink-900 leading-[1.26]">
                “{siteConfig.vision}”
              </blockquote>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-brand-900/15 lg:pl-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-2 sm:mb-3">
                Our Mission
              </p>
              <p className="text-sm sm:text-base md:text-lg text-ink-700 leading-relaxed">
                {siteConfig.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Deep Emerald Full-Width Coalition Reach & Where Your Gift Goes Band */}
      <section aria-label="Coalition reach and resource stewardship" className="relative overflow-hidden bg-brand-950 text-white py-12 md:py-24">
        {shaderEligible && (
          <Suspense fallback={null}>
            <ShaderBackdrop frag={contoursFrag} className="absolute inset-0 h-full w-full" />
          </Suspense>
        )}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          {anchorStat && (
            <div className="pb-10 md:pb-16 border-b border-white/15">
              <SectionHeading
                tone="dark"
                eyebrow="Verified coalition reach"
                title="Coalition reach across Kisii County"
                description="Figures backed by our published directory and registered CBO governance records. Resident child counts are withheld under Article 9 safeguarding policy."
                className="mb-8 md:mb-12"
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
                <div className="lg:col-span-5 lg:border-r lg:border-white/15 lg:pr-10">
                  <p className="font-[var(--font-display)] text-[clamp(3.25rem,7vw,5.75rem)] font-medium text-white leading-none tabular-nums">
                    {anchorStat.value}
                    {anchorStat.suffix}
                  </p>
                  <p className="mt-3 sm:mt-4 text-lg sm:text-xl font-semibold text-sand-100">{anchorStat.label}</p>
                  <p className="mt-1.5 sm:mt-2 text-sm md:text-base text-sand-200 leading-relaxed">
                    {anchorStat.detail}
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-3 gap-3 sm:gap-8 pt-4 sm:pt-0 border-t border-white/10 lg:border-t-0">
                  {supportingStats.map((stat) => (
                    <div key={stat.id}>
                      <p className="font-[var(--font-display)] text-2xl sm:text-4xl font-medium text-sand-100 leading-none tabular-nums">
                        {stat.value}
                        {stat.suffix}
                      </p>
                      <p className="mt-2 sm:mt-3 text-xs sm:text-base font-semibold text-white leading-snug">{stat.label}</p>
                      <p className="hidden sm:block mt-1.5 text-sm text-sand-200 leading-relaxed">{stat.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Where your gift goes */}
          <div className="pt-10 md:pt-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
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
              <Button
                to="/resources#reporting"
                variant="secondary"
                className="self-start md:self-auto shrink-0 border-white/40 text-white hover:bg-white/10 hover:border-white/70"
              >
                Treasury &amp; reporting
              </Button>
            </div>

            <div
              ref={giftTrackRef}
              onScroll={handleGiftScroll}
              role="region"
              aria-roledescription="carousel"
              aria-label="Programme funding priorities"
              className="relative no-scrollbar flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-px-4 sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0"
            >
              {siteConfig.giftAllocations.map((allocation, idx) => (
                <div
                  key={allocation.title}
                  className="snap-start shrink-0 w-[85%] sm:w-auto rounded-2xl bg-brand-900/80 border border-white/15 p-5 sm:p-6 flex flex-col"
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

            <div className="sm:hidden mt-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Select priority card">
                {siteConfig.giftAllocations.map((allocation, idx) => (
                  <button
                    key={allocation.title}
                    type="button"
                    role="tab"
                    aria-selected={activeGiftSlide === idx}
                    aria-label={`Priority 0${idx + 1}: ${allocation.title}`}
                    onClick={() => scrollToGiftSlide(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeGiftSlide === idx
                        ? 'w-6 bg-gold'
                        : 'w-2 bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToGiftSlide(activeGiftSlide - 1)}
                  disabled={activeGiftSlide === 0}
                  aria-label="Previous priority"
                  className="w-9 h-9 rounded-full border border-white/25 bg-brand-900/80 text-white flex items-center justify-center hover:bg-brand-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToGiftSlide(activeGiftSlide + 1)}
                  disabled={activeGiftSlide === siteConfig.giftAllocations.length - 1}
                  aria-label="Next priority"
                  className="w-9 h-9 rounded-full border border-white/25 bg-brand-900/80 text-white flex items-center justify-center hover:bg-brand-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. What We Do — Warm Sand Ground with Editorial Numbered List */}
      <section className="bg-sand-100 py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 md:mb-12">
            <SectionHeading
              eyebrow="Coalition programmes"
              title="What we do"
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
                  className="py-4 md:py-7 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-center transition-colors hover:bg-cream/80 px-2 md:px-4 -mx-2 md:-mx-4 rounded-xl"
                >
                  <div className="md:col-span-6 lg:col-span-6 flex items-center gap-3 md:gap-6">
                    <span className="font-[var(--font-display)] text-lg md:text-3xl font-medium text-brand-700 tabular-nums shrink-0">
                      {cap.number}
                    </span>
                    <div className="hidden md:flex w-10 h-10 rounded-xl bg-white text-brand-700 border border-brand-900/10 items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg md:text-xl font-medium text-ink-900 leading-snug">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="md:col-span-6 text-sm md:text-base text-ink-700 leading-relaxed pl-8 md:pl-0">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Community Stewardship Landscape Break */}
      <section aria-label="Community stewardship across Kisii highlands" className="bg-white border-y border-brand-900/10">
        <div className="relative h-[220px] sm:h-[280px] md:h-[420px] overflow-hidden bg-brand-950">
          <img
            ref={stewardshipImgRef}
            src={siteImages.caregiversGarden}
            srcSet={responsiveSrcSets[siteImages.caregiversGarden]}
            sizes="100vw"
            alt="Caregivers and community members tending green garden beds in Kisii County"
            width={1376}
            height={768}
            loading="lazy"
            onLoad={() => setStewardshipImgLoaded(true)}
            className="w-full h-full object-cover object-center"
          />
          {stewardshipImgLoaded && shaderEligible && (
            <Suspense fallback={null}>
              <LandscapeAuroraLayer />
            </Suspense>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-brand-950/88 via-brand-950/32 to-transparent pointer-events-none"
          />
          <div className="absolute inset-x-0 bottom-0 z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-5 sm:pb-8 md:pb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sand-200 mb-1.5 sm:mb-2">
              Community stewardship · Kisii County
            </p>
            <p className="font-[var(--font-display)] text-lg sm:text-xl md:text-3xl text-white max-w-2xl leading-snug">
              Empowering households, parishes, and caregivers so children grow up rooted in their own communities.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Our Approach (Editorial 4-step columns) */}
      <section className="bg-white py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
            <SectionHeading
              eyebrow="Family first · Institutional care as temporary last resort"
              title="Our approach to care and reintegration"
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
      <section className="bg-sand-100 py-12 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <SectionHeading
              eyebrow="Registered directory · Kisii County"
              title="Member institutions"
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {memberInstitutions.map((inst, idx) => (
              <div key={inst.slug} className={idx >= 2 ? 'hidden sm:block h-full' : 'h-full'}>
                <InstitutionCard institution={inst} />
              </div>
            ))}
          </div>
          <div className="mt-5 sm:hidden">
            <Link
              to="/members"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-4"
            >
              <span>Browse all {memberInstitutions.length} member institutions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Statutory & Community Partners + Donor / Referrer FAQ */}
      <section className="bg-white py-12 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12 md:space-y-20">
          <div>
            <SectionHeading
              eyebrow="Statutory alignment & grassroots collaboration"
              title="Working alongside community and statutory partners"
              description="KICCHI CARE operates alongside Kisii County statutory offices, local schools, churches, and health volunteers—never in isolation."
              className="mb-8 md:mb-10"
            />
            <div className="divide-y divide-brand-900/10 border-y border-brand-900/10 sm:border-y-0 sm:divide-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
              {siteConfig.statutoryAndCommunityPartners.map((partner) => (
                <div
                  key={partner.name}
                  className="py-3.5 sm:py-5 sm:px-5 sm:rounded-2xl sm:bg-cream sm:border sm:border-brand-900/10 flex items-start gap-4"
                >
                  <div className="hidden sm:flex w-11 h-11 rounded-xl bg-sand-100 text-brand-700 items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-700">
                      {partner.abbr}
                    </p>
                    <h3 className="text-base font-semibold text-ink-900 mt-0.5 sm:mt-1 leading-snug">
                      {partner.name}
                    </h3>
                    <p className="text-sm text-ink-600 mt-0.5 sm:mt-1 leading-relaxed">{partner.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-10 md:pt-14 border-t border-brand-900/10">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Accountability & referrals"
                title="Questions from donors and referrers"
                description="Clear answers on treasury controls, child privacy rules, monthly stewardship, and how to refer a family in need."
              />
              <div className="mt-6 md:mt-7 flex flex-wrap gap-3">
                <Button to="/resources" variant="primary">
                  Governance &amp; downloads
                </Button>
                <Button to="/report" variant="secondary">
                  Report a concern
                </Button>
              </div>
            </div>
            <div className="lg:col-span-7">
              <Accordion items={displayedFaqs} />
              <div className="mt-4 sm:hidden">
                <Link
                  to="/resources#faq"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-4"
                >
                  <span>View all {siteConfig.donorAndReferrerFaqs.length} FAQs</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Newsletter Section (Warm Cream Ground Above Signature Kitenge Footer) */}
      <section className="bg-cream py-12 md:py-24 border-t border-brand-900/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
            Coalition updates · Zero spam
          </p>
          <h2 className="text-[clamp(1.85rem,3.3vw,2.75rem)] font-medium text-ink-900 leading-[1.12]">
            Stay informed about family-centred care in Kisii
          </h2>
          <p className="mt-4 text-base md:text-lg text-ink-700 max-w-2xl mx-auto leading-relaxed">
            Receive coalition updates, training notices, and annual transparency reports. No spam, and you can unsubscribe at any time.
          </p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
