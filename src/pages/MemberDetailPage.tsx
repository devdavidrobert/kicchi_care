import { useParams, Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldAlert, ArrowLeft, Check } from 'lucide-react';
import { siteImages } from '../assets/media';
import { memberInstitutions } from '../content/members';
import { usePageMeta } from '../lib/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';
import { InstitutionLocationArt } from '../components/InstitutionLocationArt';

export function MemberDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const institution = memberInstitutions.find((m) => m.slug === slug);

  usePageMeta(
    institution ? institution.name : 'Institution Not Found',
    institution
      ? `${institution.name} in ${institution.ward ? `${institution.ward}, ` : ''}${institution.subCounty}. ${institution.summary}`
      : 'Member institution profile could not be found.'
  );

  if (!institution) {
    return (
      <section className="bg-cream py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl font-semibold text-ink-900">Institution profile not found</h1>
          <p className="mt-3 text-base text-ink-700">
            The member profile you requested could not be located in our directory.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Button to="/members" variant="primary">
              Back to directory
            </Button>
            <Button to="/contact" variant="secondary">
              Contact coalition
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-cream overflow-hidden pt-8 pb-12 md:py-16">
      <PageBackdrop src={siteImages.hillsPanorama} scrim="soft" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Our Members', to: '/members' },
            { label: institution.name },
          ]}
        />

        <div className="bg-white rounded-2xl border border-brand-900/10 shadow-sm overflow-hidden">
          <div className="hidden sm:block">
            <InstitutionLocationArt ward={institution.ward} subCounty={institution.subCounty} detail />
          </div>

          <div className="p-4 sm:p-6 md:p-10">
            <div className="text-xs sm:text-sm text-ink-600 mb-2 sm:mb-3">
              <span className="font-semibold uppercase tracking-[0.12em] text-brand-700">
                {institution.registrationStatus}
              </span>
              <span aria-hidden="true"> · </span>
              <span>{institution.registrationNumber}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium text-ink-900 leading-tight">
              {institution.name}
            </h1>

            <p className="mt-2 sm:mt-3 inline-flex items-center gap-2 text-sm md:text-base text-ink-700">
              <MapPin className="w-4 h-4 text-brand-600 shrink-0" aria-hidden="true" />
              <span>
                {institution.ward ? `${institution.ward} Ward, ` : ''}{institution.subCounty} Sub-County, Kisii County
              </span>
            </p>

            {/* Safeguarding notice on visits & photos */}
            <div className="mt-4 sm:mt-6 rounded-xl bg-sand-100 border border-clay-600/25 p-3.5 sm:p-4 flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-ink-900">
              <ShieldAlert className="w-4 h-4 sm:w-5 sm:h-5 text-clay-600 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Safeguarding rule:</strong> Visits, interviews, and photography are strictly subject to prior appointment and KICCHI CARE Article 9 safeguarding approval. No resident child counts or identifying child details are published.
              </p>
            </div>

            <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
              <div className="md:col-span-7 space-y-5 sm:space-y-6">
                <div>
                  <h2 className="text-lg sm:text-xl font-medium text-ink-900 mb-1.5 sm:mb-2">About this institution</h2>
                  <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{institution.about}</p>
                </div>

                <div>
                  <h2 className="text-lg sm:text-xl font-medium text-ink-900 mb-2.5 sm:mb-3">Services provided</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                    {institution.services.map((srv) => (
                      <li key={srv} className="flex items-center gap-2 text-sm text-ink-700">
                        <Check className="w-4 h-4 text-brand-600 shrink-0" aria-hidden="true" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-lg sm:text-xl font-medium text-ink-900 mb-1.5 sm:mb-2">Age groups supported</h2>
                  <p className="text-sm text-ink-700">{institution.ageGroups.join(' · ')}</p>
                </div>
              </div>

              <div className="md:col-span-5">
                <Card className="bg-sand-100 p-4 sm:p-6 space-y-3.5 sm:space-y-4">
                  <h2 className="text-base sm:text-lg font-medium text-ink-900">How to contact or refer</h2>
                  <p className="text-sm text-ink-700 leading-relaxed">
                    {institution.referralInstructions}
                  </p>
                  <div className="pt-3 border-t border-brand-900/10 space-y-2 text-sm text-ink-700">
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-brand-700 shrink-0" aria-hidden="true" />
                      <a
                        href={`tel:${institution.contactPhone.replace(/\s+/g, '')}`}
                        className="hover:text-brand-700 underline-offset-4 hover:underline"
                      >
                        {institution.contactPhone}
                      </a>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-brand-700 shrink-0" aria-hidden="true" />
                      <a
                        href={`mailto:${institution.contactEmail}`}
                        className="break-all sm:break-normal hover:text-brand-700 underline-offset-4 hover:underline"
                      >
                        {institution.contactEmail}
                      </a>
                    </p>
                  </div>
                  <div className="pt-1 flex flex-col gap-2">
                    <Button to="/contact" variant="primary" size="sm" className="w-full">
                      Contact coalition office
                    </Button>
                    <Button to="/get-involved" variant="secondary" size="sm" className="w-full">
                      Support coalition work
                    </Button>
                  </div>
                </Card>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-brand-900/10">
              <Link
                to="/members"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to all member institutions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
