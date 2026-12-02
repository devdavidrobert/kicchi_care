import { Scale, CheckCircle2 } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import {
  approachSteps,
  alternativeCareOptions,
  familySupportAreas,
  reintegrationFaqs,
} from '../content/reintegration';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { Timeline } from '../components/Timeline';
import { Card } from '../components/Card';
import { Accordion } from '../components/Accordion';
import { WaveDivider } from '../components/WaveDivider';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';
import { MotionItem, MotionSection, MotionStagger } from '../components/MotionSection';

export function ReintegrationPage() {
  usePageMeta(
    'Reintegration & Alternative Care',
    'How KICCHI-Care prioritises family-first care, safe reunification, alternative family care options under Kenyan law, and caregiver support.'
  );

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-12 pb-16 md:py-20">
        <PageBackdrop src="/src/assets/images/kisii_pathway_home_1796001331292.jpg" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Reintegration & Alternative Care' }]} />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-700 mb-2">
              Family first · Best interests of the child
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold text-ink-900 leading-tight">
              Safe reintegration and family-based alternative care
            </h1>
            <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed">
              Every child belongs in a safe, nurturing family. Residential institutional care is used strictly as a temporary last resort while social workers trace family, strengthen households, or coordinate lawful family-based alternatives.
            </p>
          </div>

          <div className="mt-8 rounded-2xl bg-white border border-brand-900/10 p-5 md:p-6 flex items-start gap-3.5 max-w-3xl shadow-sm">
            <Scale className="w-6 h-6 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm md:text-base text-ink-700 leading-relaxed">
              <strong className="text-ink-900">Statutory alignment: </strong>
              All reintegration assessments, placements, and legal reviews follow Kenyan law—including the Children Act—and are made jointly with the Department of Children’s Services and relevant government authorities.
            </p>
          </div>
        </div>
      </section>

      <WaveDivider from="cream" to="white" />

      {/* Detailed 4-step process */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Step-by-step process"
            title="How safe reintegration works"
            description="No child is transitioned without careful preparation, safety checks, and ongoing follow-up."
            className="mb-10"
          />
          <Timeline steps={approachSteps} detailed />
        </div>
      </section>

      <WaveDivider from="white" to="brand" flip />

      {/* Alternative Care Options */}
      <section className="bg-brand-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Options considered by authorised professionals"
            title="Family-based alternative care pathways"
            description="When returning to birth parents is not immediately safe or possible, authorised child-protection professionals assess these family-based options."
            className="mb-10"
          />
          <MotionStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {alternativeCareOptions.map((option) => (
              <MotionItem key={option.title} className="h-full">
                <Card interactive className="h-full">
                  <p className="text-xs font-semibold text-brand-700 mb-2">
                    Option considered by authorised professionals
                  </p>
                  <h3 className="text-xl font-semibold text-ink-900 mb-2">{option.title}</h3>
                  <p className="text-sm md:text-base text-ink-700 leading-relaxed">
                    {option.description}
                  </p>
                </Card>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      <WaveDivider from="brand" to="cream" />

      {/* For Families & Caregivers */}
      <section className="bg-cream py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="For parents, kinship & foster caregivers"
                title="Support available to families"
                description="Poverty or temporary crisis should never be the sole reason a child grows up outside a family."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/contact" variant="primary">
                  Speak with our team
                </Button>
                <Button to="/members" variant="secondary">
                  Find a local institution
                </Button>
              </div>
            </div>
            <MotionStagger className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {familySupportAreas.map((area) => (
                <MotionItem key={area.title} className="h-full">
                  <Card interactive className="p-5 h-full">
                    <div className="flex items-center gap-2 mb-2 text-brand-700">
                      <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <h3 className="text-lg font-semibold text-ink-900">{area.title}</h3>
                    </div>
                    <p className="text-sm text-ink-700 leading-relaxed">{area.description}</p>
                  </Card>
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </div>
      </section>

      <WaveDivider from="cream" to="white" flip />

      {/* FAQ Accordion */}
      <section className="bg-white py-16 md:py-20">
        <MotionSection className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            align="center"
            eyebrow="Questions & answers"
            title="Frequently asked questions about care reform"
            className="mb-10"
          />
          <Accordion items={reintegrationFaqs} />
        </MotionSection>
      </section>
    </>
  );
}
