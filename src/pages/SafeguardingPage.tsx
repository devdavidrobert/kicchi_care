import { useEffect, useState } from 'react';
import { ShieldCheck, CameraOff, UserCheck, PhoneCall, Scale, Download, ChevronDown } from 'lucide-react';
import { siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { usePageMeta } from '../lib/usePageMeta';
import { useMediaQuery } from '../lib/useMediaQuery';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';

const constitutionArticle9Clauses = [
  'The best interests, safety and dignity of each child shall guide all CBO activities.',
  'No member or volunteer may abuse, exploit, discriminate against, threaten or improperly discipline a child.',
  'Concerns about abuse or immediate risk shall be referred promptly to the appropriate child-protection or emergency authority.',
  'Personal information, photographs and case details shall be handled confidentially and shared only with proper consent or where required to protect a child or comply with law.',
  'The CBO shall seek appropriate consent and assent before activities, interviews, photographs or publication of identifiable information.',
  'Members working directly with children should receive appropriate safeguarding orientation and comply with applicable vetting and legal requirements.',
];

const statutoryArticle9Alignment = [
  {
    title: 'Non-separation from parents (UNCRC Article 9)',
    body: 'A child shall not be separated from parents against their will except when competent judicial or child-protection authorities determine separation is strictly necessary for the best interests of the child (such as severe abuse or neglect).',
  },
  {
    title: 'Best interests & family-based care (Children Act, 2022)',
    body: 'Section 8 of Kenya’s Children Act, 2022 makes the child’s best interests the primary consideration in every action. Where protective separation occurs, residential institutional care is strictly temporary while kinship, guardianship, foster care, or safe reunification is prioritised.',
  },
  {
    title: 'Right to regular contact & tracing',
    body: 'In accordance with UNCRC Article 9(3) and Article 53(1)(e) of the Constitution of Kenya, separated children retain the right to maintain regular personal relations and direct contact with both parents unless contrary to their welfare, alongside urgent state-assisted tracing and reunification.',
  },
];

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Best interests and zero tolerance',
    body: 'Every activity, placement, and partnership is guided by the best interests of the child. KICCHI CARE enforces zero tolerance for physical, emotional, or sexual abuse, exploitation, neglect, discrimination, threats, or improper discipline.',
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
    'Article 9 of the KICCHI CARE Constitution aligned with UNCRC Article 9 and the Kenya Children Act, 2022: zero tolerance for abuse, non-separation principles, media consent, and volunteer vetting.'
  );

  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [article9Open, setArticle9Open] = useState(isDesktop);
  const [statutoryOpen, setStatutoryOpen] = useState(isDesktop);

  useEffect(() => {
    setArticle9Open(isDesktop);
    setStatutoryOpen(isDesktop);
  }, [isDesktop]);

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-12 pb-12 md:py-22">
        <PageBackdrop src={siteImages.sanctuaryGrove} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Safeguarding' }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
            Constitution Article 9 · UNCRC Article 9 &amp; Children Act, 2022
          </p>
          <h1 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium text-ink-900 leading-[1.08]">
            Child Safeguarding &amp; Confidentiality
          </h1>
          <p className="mt-4 text-base md:text-lg text-ink-700 leading-relaxed">
            Child safety and the right to family life sit at the heart of every member institution in KICCHI CARE Reform and Reintegration CBO. Below are the exact provisions of Article 9 of our Constitution alongside our statutory Kenyan and UNCRC Article 9 family-preservation alignment.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button to="/report" variant="primary">
              Report a safeguarding concern
            </Button>
            <a
              href="/documents/kicchi-care-constitution.pdf"
              download
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-700 text-brand-900 hover:bg-sand-100 px-5 py-2.5 text-sm font-semibold transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download Full Constitution (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 md:py-16 border-t border-brand-900/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8 md:space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card key={pillar.title} className="p-4 sm:p-6 h-full">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-sand-100 text-brand-700 flex items-center justify-center mb-2.5 sm:mb-4">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-medium text-ink-900 mb-1.5 sm:mb-2">{pillar.title}</h2>
                  <p className="text-sm md:text-base text-ink-700 leading-relaxed">{pillar.body}</p>
                </Card>
              );
            })}
          </div>

          {/* Verbatim Constitution Article 9 + UNCRC Article 9 Statutory Alignment (Accordion defaultOpen driven by viewport) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <Card className="lg:col-span-6 p-0 bg-cream overflow-hidden">
              <button
                type="button"
                id="article9-accordion-btn"
                aria-expanded={article9Open}
                aria-controls="article9-accordion-panel"
                onClick={() => setArticle9Open((prev) => !prev)}
                className="w-full p-6 md:p-7 text-left flex items-start justify-between gap-4 cursor-pointer hover:bg-sand-100/40 transition-colors"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay-600 mb-1.5">
                    Constitution text · Pages 3–4
                  </p>
                  <h2 className="text-xl md:text-2xl font-medium text-ink-900">
                    Article 9: Child Safeguarding and Confidentiality
                  </h2>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-brand-700 shrink-0 mt-1 transition-transform duration-200 ${
                    article9Open ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div
                id="article9-accordion-panel"
                role="region"
                aria-labelledby="article9-accordion-btn"
                hidden={!article9Open}
                className="px-6 pb-6 md:px-7 md:pb-7"
              >
                <ul className="space-y-3 text-sm md:text-base text-ink-700 leading-relaxed">
                  {constitutionArticle9Clauses.map((clause) => (
                    <li key={clause} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-700 mt-2.5 shrink-0" aria-hidden="true" />
                      <span>{clause}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-4 border-t border-brand-900/10 flex flex-wrap gap-4">
                  <a
                    href="/documents/kicchi-care-article-9-safeguarding-policy.pdf"
                    download
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900 hover:underline underline-offset-4"
                  >
                    <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Download Article 9 Policy (PDF)</span>
                  </a>
                  <a
                    href="/documents/kicchi-care-constitution.pdf"
                    download
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900 hover:underline underline-offset-4"
                  >
                    <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Download Constitution (PDF)</span>
                  </a>
                </div>
              </div>
            </Card>

            <Card className="lg:col-span-6 p-0 bg-white overflow-hidden">
              <button
                type="button"
                id="statutory-accordion-btn"
                aria-expanded={statutoryOpen}
                aria-controls="statutory-accordion-panel"
                onClick={() => setStatutoryOpen((prev) => !prev)}
                className="w-full p-6 md:p-7 text-left flex items-start justify-between gap-4 cursor-pointer hover:bg-cream/60 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Scale className="w-4 h-4 text-brand-700 shrink-0" aria-hidden="true" />
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                      Statutory &amp; international standard
                    </p>
                  </div>
                  <h2 className="text-xl md:text-2xl font-medium text-ink-900">
                    UNCRC Article 9 &amp; Kenya Children Act, 2022
                  </h2>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-brand-700 shrink-0 mt-1 transition-transform duration-200 ${
                    statutoryOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div
                id="statutory-accordion-panel"
                role="region"
                aria-labelledby="statutory-accordion-btn"
                hidden={!statutoryOpen}
                className="px-6 pb-6 md:px-7 md:pb-7"
              >
                <div className="space-y-4">
                  {statutoryArticle9Alignment.map((item) => (
                    <div key={item.title} className="border-b border-brand-900/10 pb-4 last:border-b-0 last:pb-0">
                      <h3 className="text-base font-medium text-ink-900">{item.title}</h3>
                      <p className="mt-1 text-sm text-ink-700 leading-relaxed">{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="rounded-2xl bg-sand-100 border border-brand-900/10 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-medium text-ink-900">Report a concern or request safeguarding support</h2>
              <p className="text-sm text-ink-700 mt-1">
                Submit a confidential report directly to our safeguarding lead, or call Childline Kenya on{' '}
                <a
                  href={`tel:${siteConfig.childlineNumber}`}
                  className="font-semibold text-clay-600 underline underline-offset-4"
                >
                  {siteConfig.childlineNumber}
                </a>{' '}
                if a child is in immediate danger.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button to="/report" variant="primary">
                Report a concern
              </Button>
              <Button to="/contact" variant="secondary">
                Contact our team
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
