import { Scale, CheckCircle2 } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import {
  approachSteps,
  alternativeCareOptions,
  familySupportAreas,
  reintegrationFaqs,
} from '../content/reintegration';
import { siteImages } from '../assets/media';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { Timeline } from '../components/Timeline';
import { Card } from '../components/Card';
import { Accordion } from '../components/Accordion';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';

export function ReintegrationPage() {
  usePageMeta(
    'Reintegration & Alternative Care',
    'How KICCHI CARE prioritises family-first care, safe reunification, alternative family care options under Kenyan law, and caregiver support.'
  );

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-8 pb-10 sm:pt-12 sm:pb-14 md:py-22">
        <PageBackdrop src={siteImages.socialWorkerVisit} withShader shaderKey="reintegration-radiance" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Reintegration & Alternative Care' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-2 sm:mb-3">
              Family first · Best interests of the child
            </p>
            <h1 className="text-[clamp(1.9rem,4.2vw,3.5rem)] font-medium text-ink-900 leading-[1.08]">
              Safe reintegration and family-based alternative care
            </h1>
            <p className="mt-3 sm:mt-5 text-sm sm:text-base md:text-lg text-ink-700 leading-relaxed">
              Every child belongs in a safe, nurturing family. Residential institutional care is used strictly as a temporary last resort while social workers trace family, strengthen households, or coordinate lawful family-based alternatives.
            </p>
          </div>

          <div className="mt-5 sm:mt-8 rounded-2xl bg-white border border-brand-900/10 p-4 sm:p-5 md:p-6 flex items-start gap-3 max-w-3xl shadow-sm">
            <Scale className="w-5 h-5 sm:w-6 sm:h-6 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm md:text-base text-ink-700 leading-relaxed">
              <strong className="text-ink-900">Statutory alignment: </strong>
              All reintegration assessments, placements, and legal reviews follow Kenyan law—including the Children Act—and are made jointly with the Department of Children’s Services and relevant government authorities.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed 4-step process */}
      <section className="bg-white py-10 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Step-by-step process"
            title="How safe reintegration works"
            description="No child is transitioned without careful preparation, safety checks, and ongoing follow-up."
            className="mb-7 md:mb-12"
          />
          <Timeline steps={approachSteps} detailed />
        </div>
      </section>

      {/* Alternative Care Options */}
      <section className="bg-sand-100 py-10 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Options considered by authorised professionals"
            title="Family-based alternative care pathways"
            description="When returning to birth parents is not immediately safe or possible, authorised child-protection professionals assess these family-based options."
            className="mb-6 md:mb-10"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {alternativeCareOptions.map((option) => (
              <div key={option.title} className="h-full">
                <Card interactive className="h-full p-4 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clay-600 mb-1.5 sm:mb-2">
                    Authorised pathway
                  </p>
                  <h3 className="text-lg sm:text-xl font-medium text-ink-900 mb-1.5 sm:mb-2">{option.title}</h3>
                  <p className="text-sm md:text-base text-ink-700 leading-relaxed">
                    {option.description}
                  </p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Families & Caregivers */}
      <section className="bg-white py-10 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="For parents, kinship & foster caregivers"
                title="Support available to families"
                description="Poverty or temporary crisis should never be the sole reason a child grows up outside a family."
              />
              <div className="mt-5 sm:mt-6 flex flex-wrap gap-3">
                <Button to="/contact" variant="primary" size="sm">
                  Speak with our team
                </Button>
                <Button to="/members" variant="secondary" size="sm">
                  Find a local institution
                </Button>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
              {familySupportAreas.map((area) => (
                <div key={area.title} className="h-full">
                  <Card interactive className="p-4 sm:p-5 h-full">
                    <div className="flex items-center gap-2 mb-1.5 sm:mb-2 text-brand-700">
                      <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <h3 className="text-base sm:text-lg font-medium text-ink-900">{area.title}</h3>
                    </div>
                    <p className="text-sm text-ink-700 leading-relaxed">{area.description}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-sand-100 py-10 md:py-24 border-t border-brand-900/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            align="center"
            eyebrow="Questions & answers"
            title="Frequently asked questions about care reform"
            className="mb-6 md:mb-10"
          />
          <Accordion items={reintegrationFaqs} />
        </div>
      </section>
    </>
  );
}
