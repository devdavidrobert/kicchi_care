import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { usePageMeta } from '../lib/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Card } from '../components/Card';
import { ContactForm } from '../components/ContactForm';
import { PageBackdrop } from '../components/PageBackdrop';
import { KisiiCountyMapSvg } from '../components/illustrations/EditorialIllustrations';

export function ContactPage() {
  usePageMeta(
    'Contact Us',
    'Get in touch with KICCHI-Care Reform and Reintegration Kisii in Kisii Central, Kisii County.'
  );

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-14 pb-16 md:py-22">
        <PageBackdrop src={siteImages.heroBackdrop} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
              Kisii Central office
            </p>
            <h1 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-semibold text-ink-900 leading-[1.08]">
              Contact <em className="italic font-normal text-brand-700">KICCHI-Care</em>
            </h1>
            <p className="mt-4 text-base md:text-lg text-ink-700 leading-relaxed">
              Reach out with general questions, referrals, media or donor inquiries, or partnership proposals. If a child is in immediate danger, please call emergency services or Childline Kenya on 116.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <Card className="p-6 md:p-8">
              <h2 className="text-2xl font-semibold text-ink-900 mb-5">Send us a message</h2>
              <ContactForm />
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card className="bg-cream p-6 space-y-4">
              <div>
                <h2 className="text-xl font-semibold text-ink-900">Office &amp; Chairperson contact</h2>
                <p className="mt-1 text-xs text-ink-500 leading-relaxed">
                  Connect with KICCHI-Care Reform and Reintegration CBO or reach Co-Founder &amp; Chairperson Bishop Robert Nyamwange directly below.
                </p>
              </div>
              <ul className="space-y-3.5 text-sm text-ink-700">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{siteConfig.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                    className="font-medium text-ink-900 hover:text-brand-700 hover:underline underline-offset-4"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="block font-medium text-ink-900 hover:text-brand-700 hover:underline underline-offset-4 break-all"
                    >
                      {siteConfig.email}
                    </a>
                    <a
                      href={`mailto:${siteConfig.secondaryEmail}`}
                      className="block text-ink-700 hover:text-brand-700 hover:underline underline-offset-4 break-all"
                    >
                      {siteConfig.secondaryEmail}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{siteConfig.officeHours}</span>
                </li>
              </ul>

              <div className="pt-4 border-t border-brand-900/10">
                <p className="text-xs text-ink-700">
                  <span className="font-semibold text-ink-900">CBO Reg. No.:</span>{' '}
                  {siteConfig.registrationDetails.registrationNo} ({siteConfig.registrationDetails.dateOfRegistration})
                </p>
              </div>
            </Card>

            <div className="rounded-2xl border border-brand-900/10 bg-brand-50 p-3">
              <KisiiCountyMapSvg className="w-full h-auto" />
              <p className="mt-2 text-xs text-ink-500 text-center">
                Kisii Town · Kisii Central, Kisii County
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
