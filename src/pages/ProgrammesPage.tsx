import {
  Compass,
  HeartHandshake,
  GraduationCap,
  Sparkles,
  ClipboardCheck,
  ShieldCheck,
  Handshake,
} from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import { programmes } from '../content/programmes';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Card } from '../components/Card';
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
      <section className="relative bg-cream overflow-hidden pt-12 pb-16 md:py-20">
        <PageBackdrop src="/src/assets/images/kisii_education_desk_1796001330956.jpg" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'What We Do' }]} />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-700 mb-2">Coalition programmes</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-ink-900 leading-tight">
              Coordinated care, family support, and reintegration services
            </h1>
            <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed">
              Each activity below reflects our commitment to keeping children safe, strengthening families, and working transparently with statutory authorities in Kisii County.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20 border-t border-brand-900/10">
        <MotionStagger className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          {programmes.map((prog) => {
            const Icon = iconMap[prog.iconName];
            return (
              <MotionItem key={prog.id}>
                <Card interactive className="p-6 md:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-7">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:scale-105">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-semibold text-ink-500 tabular-nums">
                          Programme {prog.number}
                        </span>
                      </div>
                      <h2 className="text-2xl font-semibold text-ink-900 leading-snug">
                        {prog.title}
                      </h2>
                      <p className="mt-3 text-base text-ink-700 leading-relaxed">
                        {prog.fullDescription}
                      </p>
                    </div>

                    <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                      <div className="rounded-xl bg-brand-50/70 border border-brand-900/10 p-4">
                        <p className="text-xs font-semibold text-brand-900 mb-1">How to get help</p>
                        <p className="text-sm text-ink-700 leading-relaxed">{prog.howToGetHelp}</p>
                      </div>
                      <div className="rounded-xl bg-cream border border-brand-900/10 p-4">
                        <p className="text-xs font-semibold text-ink-900 mb-1">How to support</p>
                        <p className="text-sm text-ink-700 leading-relaxed">{prog.howToSupport}</p>
                      </div>
                    </div>
                  </div>
                </Card>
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
