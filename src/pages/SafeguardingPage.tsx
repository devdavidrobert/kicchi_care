import { ShieldCheck, CameraOff, UserCheck, PhoneCall } from 'lucide-react';
import { siteImages } from '../assets/media';
import { usePageMeta } from '../lib/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';
import { MotionItem, MotionStagger } from '../components/MotionSection';

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Best interests and zero tolerance',
    body: 'Every activity, placement, and partnership is guided by the best interests of the child. KICCHI-Care enforces zero tolerance for physical, emotional, or sexual abuse, exploitation, neglect, discrimination, threats, or improper discipline.',
  },
  {
    icon: PhoneCall,
    title: 'Prompt referral of concerns',
    body: 'All staff, volunteers, and member institutions must immediately refer suspected or disclosed abuse concerns to the designated Safeguarding Lead, the Department of Children’s Services, or emergency authorities.',
  },
  {
    icon: CameraOff,
    title: 'Confidentiality, consent, and assent',
    body: 'Children’s names, schools, case histories, and identifiable images are strictly protected. Photographs, interviews, or publications require documented parental/guardian consent, child assent, and safeguarding review, with EXIF metadata stripped.',
  },
  {
    icon: UserCheck,
    title: 'Mandatory vetting and orientation',
    body: 'Anyone working or volunteering directly with children undergoes background vetting, reference verification, safeguarding orientation, and signs the Coalition Code of Conduct before engagement.',
  },
];

export function SafeguardingPage() {
  usePageMeta(
    'Child Safeguarding Policy (Article 9)',
    'Summary of Article 9 of the KICCHI-Care Constitution: zero tolerance for abuse, prompt referral, media consent, and volunteer vetting.'
  );

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-14 pb-16 md:py-22">
        <PageBackdrop src={siteImages.sanctuaryGrove} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Safeguarding' }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
            Article 9 of the Constitution
          </p>
          <h1 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-semibold text-ink-900 leading-[1.08]">
            Child <em className="italic font-normal text-brand-700">Safeguarding</em> Commitment
          </h1>
          <p className="mt-4 text-base md:text-lg text-ink-700 leading-relaxed">
            Child safety is foundational to every member institution in KICCHI-Care Reform and Reintegration Kisii. Below is a plain-language summary of Article 9 of our Constitution.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16 border-t border-brand-900/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <MotionStagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <MotionItem key={pillar.title} className="h-full">
                  <Card interactive className="p-6 h-full">
                    <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:scale-105">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h2 className="text-xl font-semibold text-ink-900 mb-2">{pillar.title}</h2>
                    <p className="text-sm md:text-base text-ink-700 leading-relaxed">{pillar.body}</p>
                  </Card>
                </MotionItem>
              );
            })}
          </MotionStagger>

          <div className="mt-10 rounded-2xl bg-brand-50 border border-brand-900/10 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-ink-900">Need safeguarding guidance or support?</h2>
              <p className="text-sm text-ink-700 mt-1">
                Reach out to our Kisii Central office, or call Childline Kenya on 116 if a child is in immediate danger.
              </p>
            </div>
            <Button to="/contact" variant="primary" className="shrink-0">
              Contact our team
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
