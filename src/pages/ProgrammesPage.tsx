import { useState } from 'react';
import {
  Compass,
  HeartHandshake,
  GraduationCap,
  Sparkles,
  ClipboardCheck,
  ShieldCheck,
  Handshake,
  ChevronDown,
} from 'lucide-react';
import { siteImages } from '../assets/media';
import { usePageMeta } from '../lib/usePageMeta';
import { programmes, type ProgrammeItem } from '../content/programmes';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import { PageBackdrop } from '../components/PageBackdrop';

const iconMap = {
  Compass,
  HeartHandshake,
  GraduationCap,
  Sparkles,
  ClipboardCheck,
  ShieldCheck,
  Handshake,
};

function ProgrammeRow({ prog }: { prog: ProgrammeItem }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = iconMap[prog.iconName];

  return (
    <article className="py-5 sm:py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
      <div className="lg:col-span-2 flex items-center gap-3 sm:gap-4">
        <span className="font-[var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-medium text-brand-700 tabular-nums leading-none">
          {prog.number}
        </span>
        <div className="hidden md:flex w-11 h-11 rounded-xl bg-sand-100 text-brand-700 items-center justify-center shrink-0">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <h2 className="lg:hidden text-xl sm:text-2xl font-medium text-ink-900 leading-snug">
          {prog.title}
        </h2>
      </div>

      <div className="lg:col-span-5">
        <h2 className="hidden lg:block text-2xl md:text-[1.65rem] font-medium text-ink-900 leading-snug">
          {prog.title}
        </h2>
        <p className="lg:mt-3 text-sm sm:text-base text-ink-700 leading-relaxed">
          {prog.fullDescription}
        </p>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="md:hidden mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-4 cursor-pointer min-h-[36px]"
        >
          <span>{expanded ? 'Hide details' : 'How to access or support'}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div
        className={`${
          expanded ? 'grid' : 'hidden md:grid'
        } lg:col-span-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5 lg:border-l lg:border-brand-900/10 lg:pl-8 pt-1 md:pt-0`}
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-700 mb-1">
            How to get help
          </p>
          <p className="text-sm text-ink-700 leading-relaxed">{prog.howToGetHelp}</p>
        </div>
        <div className="pt-3 sm:pt-0 lg:pt-4 border-t sm:border-t-0 sm:border-l lg:border-l-0 lg:border-t border-brand-900/10 sm:pl-5 lg:pl-0">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-900 mb-1">
            How to support
          </p>
          <p className="text-sm text-ink-700 leading-relaxed">{prog.howToSupport}</p>
        </div>
      </div>
    </article>
  );
}

export function ProgrammesPage() {
  usePageMeta(
    'What We Do',
    'Explore KICCHI CARE programmes across Kisii County: community outreach, family assessment, educational referrals, mentorship, reintegration follow-up, and safeguarding training.'
  );

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-10 pb-10 md:py-24">
        <PageBackdrop src={siteImages.caregiverHandsLearning} withShader shaderKey="programmes-radiance" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'What We Do' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
              Coalition programmes
            </p>
            <h1 className="text-[clamp(2rem,4.2vw,3.5rem)] font-medium text-ink-900 leading-[1.08]">
              Coordinated care, family support, and reintegration services
            </h1>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-ink-700 leading-relaxed max-w-2xl">
              Each activity below reflects our commitment to keeping children safe, strengthening families, and working transparently with statutory authorities in Kisii County.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-12 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 divide-y divide-brand-900/12 border-b border-brand-900/12">
          {programmes.map((prog) => (
            <ProgrammeRow key={prog.id} prog={prog} />
          ))}
        </div>
      </section>

      <CTASection
        title="Partner with a programme or refer a family"
        description="Whether you represent a school, church, clinic, or household in Kisii County, our coalition desk can help connect you."
      >
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            to="/get-involved"
            variant="secondary"
            size="lg"
            className="bg-sand-100 border-sand-100 text-brand-950 hover:bg-white hover:border-white font-semibold"
          >
            Get involved
          </Button>
          <Button to="/contact" variant="secondary" size="lg" className="border-white text-white hover:bg-white/10">
            Contact our office
          </Button>
        </div>
      </CTASection>
    </>
  );
}
