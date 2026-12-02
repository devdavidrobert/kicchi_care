import {
  Compass,
  HeartHandshake,
  GraduationCap,
  Sparkles,
  ClipboardCheck,
  ShieldCheck,
  Handshake,
} from 'lucide-react';
import { siteImages } from '../assets/media';
import { usePageMeta } from '../lib/usePageMeta';
import { programmes } from '../content/programmes';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import { PageBackdrop } from '../components/PageBackdrop';
import { MotionItem, MotionStagger } from '../components/MotionSection';

const iconMap = {
  Compass,
  HeartHandshake,
  GraduationCap,
  Sparkles,
  ClipboardCheck,
  ShieldCheck,
  Handshake,
};

export function ProgrammesPage() {
  usePageMeta(
    'What We Do',
    'Explore KICCHI-Care programmes across Kisii County: community outreach, family assessment, educational referrals, mentorship, reintegration follow-up, and safeguarding training.'
  );

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-14 pb-16 md:py-24">
        <PageBackdrop src={siteImages.caregiverHandsLearning} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'What We Do' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
              Coalition programmes
            </p>
            <h1 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-semibold text-ink-900 leading-[1.08]">
              Coordinated care, family support, and <em className="italic font-normal text-brand-700">reintegration</em> services
            </h1>
            <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed max-w-2xl">
              Each activity below reflects our commitment to keeping children safe, strengthening families, and working transparently with statutory authorities in Kisii County.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24 border-t border-brand-900/10">
        <MotionStagger className="max-w-7xl mx-auto px-4 sm:px-6 divide-y divide-brand-900/12 border-b border-brand-900/12">
          {programmes.map((prog) => {
            const Icon = iconMap[prog.iconName];
            return (
              <MotionItem key={prog.id}>
                <article className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-2 flex items-center gap-4">
                    <span className="font-[var(--font-display)] text-4xl font-semibold text-brand-700 tabular-nums leading-none">
                      {prog.number}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <h2 className="text-2xl md:text-[1.65rem] font-semibold text-ink-900 leading-snug">
                      {prog.title}
                    </h2>
                    <p className="mt-3 text-base text-ink-700 leading-relaxed">
                      {prog.fullDescription}
                    </p>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 lg:border-l lg:border-brand-900/10 lg:pl-8">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-700 mb-1.5">
                        How to get help
                      </p>
                      <p className="text-sm text-ink-700 leading-relaxed">{prog.howToGetHelp}</p>
                    </div>
                    <div className="pt-4 sm:pt-0 lg:pt-4 sm:border-l lg:border-l-0 lg:border-t border-brand-900/10 sm:pl-5 lg:pl-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-900 mb-1.5">
                        How to support
                      </p>
                      <p className="text-sm text-ink-700 leading-relaxed">{prog.howToSupport}</p>
                    </div>
                  </div>
                </article>
              </MotionItem>
            );
          })}
        </MotionStagger>
      </section>

      <CTASection
        title="Partner with a programme or refer a family"
        description="Whether you represent a school, church, clinic, or household in Kisii County, our coalition desk can help connect you."
      >
        <div className="flex flex-wrap justify-center gap-4">
          <Button to="/get-involved" variant="donate" size="lg">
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
