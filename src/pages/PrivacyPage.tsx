import { siteImages } from '../assets/media';
import { usePageMeta } from '../lib/usePageMeta';
import { siteConfig } from '../content/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Card } from '../components/Card';
import { PageBackdrop } from '../components/PageBackdrop';

export function PrivacyPage() {
  usePageMeta(
    'Privacy & Data Protection',
    'KICCHI-Care privacy notice and cookie statement aligned to the Kenya Data Protection Act, 2019.'
  );

  return (
    <section className="relative bg-cream overflow-hidden pt-10 pb-16 md:py-16">
      <PageBackdrop src={siteImages.sanctuaryGrove} scrim="soft" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy & Data Protection' }]} />

        <div className="bg-white rounded-2xl border border-brand-900/10 shadow-sm p-6 md:p-10 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-2">
              Aligned to the Kenya Data Protection Act, 2019
            </p>
            <h1 className="text-3xl md:text-4xl font-medium text-ink-900 leading-tight">
              Privacy Policy and Cookie Notice
            </h1>
          </div>

          <div className="space-y-4 text-sm md:text-base text-ink-700 leading-relaxed">
            <h2 className="text-xl font-semibold text-ink-900 pt-2">1. Who we are</h2>
            <p>
              {siteConfig.organizationName} (“KICCHI-Care”), located in {siteConfig.location}, acts as data controller for personal data submitted through this website.
            </p>

            <h2 className="text-xl font-semibold text-ink-900 pt-2">2. What information we collect</h2>
            <p>
              We only collect information you voluntarily submit via our contact, volunteer, partnership, donation receipt request, newsletter, or safeguarding concern forms. Safeguarding reports may be submitted anonymously, and sensitive report payloads are never written to public logs.
            </p>

            <h2 className="text-xl font-semibold text-ink-900 pt-2">3. How we use and protect data</h2>
            <p>
              Information is used solely to respond to inquiries, process volunteer vetting, coordinate partnerships, issue donation acknowledgements, or act promptly on child protection referrals in accordance with the Kenya Data Protection Act, 2019. We never sell or rent personal data.
            </p>

            <h2 className="text-xl font-semibold text-ink-900 pt-2">4. Children’s privacy</h2>
            <p>
              We do not knowingly collect personal data directly from children through this public website, and we never publish identifiable child records, school names, or case notes.
            </p>

            <h2 className="text-xl font-semibold text-ink-900 pt-2">5. Cookies and analytics</h2>
            <p>
              This site is designed to run without intrusive advertising cookies. Essential session preferences (such as language choice) remain local to your browser. If privacy-friendly analytics are enabled in production, they operate without cross-site tracking.
            </p>

            <h2 className="text-xl font-semibold text-ink-900 pt-2">6. Your rights &amp; contact</h2>
            <p>
              Under the Kenya Data Protection Act, 2019, you may request access to, correction of, or deletion of personal data we hold about you by contacting {siteConfig.email}.
            </p>
          </div>

          <Card className="bg-sand-100 border-clay-600/25 p-4 text-sm text-ink-900">
            Pre-launch notice: Have this policy reviewed by qualified Kenyan legal counsel before publishing live.
          </Card>
        </div>
      </div>
    </section>
  );
}
