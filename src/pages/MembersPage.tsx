import { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { siteImages } from '../assets/media';
import { usePageMeta } from '../lib/usePageMeta';
import { memberInstitutions } from '../content/members';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { InstitutionFilters } from '../components/InstitutionFilters';
import { InstitutionCard } from '../components/InstitutionCard';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';

export function MembersPage() {
  usePageMeta(
    'Member Institutions Directory',
    'Browse registered Kisii County Charitable Children’s Institutions in the KICCHI CARE coalition by sub-county, service, or age group.'
  );

  const [search, setSearch] = useState('');
  const [subCounty, setSubCounty] = useState('');
  const [service, setService] = useState('');
  const [ageGroup, setAgeGroup] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return memberInstitutions.filter((inst) => {
      const matchesQuery =
        !q ||
        inst.name.toLowerCase().includes(q) ||
        inst.ward?.toLowerCase().includes(q) ||
        inst.subCounty.toLowerCase().includes(q) ||
        inst.summary.toLowerCase().includes(q);
      const matchesSubCounty = !subCounty || inst.subCounty === subCounty;
      const matchesService = !service || inst.services.includes(service);
      const matchesAge = !ageGroup || inst.ageGroups.includes(ageGroup);
      return matchesQuery && matchesSubCounty && matchesService && matchesAge;
    });
  }, [search, subCounty, service, ageGroup]);

  const handleReset = () => {
    setSearch('');
    setSubCounty('');
    setService('');
    setAgeGroup('');
  };

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-8 pb-10 sm:pt-12 sm:pb-14 md:py-22">
        <PageBackdrop src={siteImages.hillsPanorama} withShader shaderKey="members-radiance" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Members' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-2 sm:mb-3">
              Coalition directory · Kisii County
            </p>
            <h1 className="text-[clamp(1.9rem,4.2vw,3.5rem)] font-medium text-ink-900 leading-[1.08]">
              Registered member institutions across Kisii County
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-ink-700 leading-relaxed">
              Filter by sub-county, care service, or age group to connect with participating Charitable Children’s Institutions.
            </p>
          </div>

          <div className="mt-4 sm:mt-6 rounded-xl bg-white border border-brand-900/10 p-3.5 sm:p-4 flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-ink-700 max-w-3xl">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              In accordance with KICCHI CARE Article 9 child safeguarding standards, resident child counts and identifying child details are never published.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-8 md:py-20 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <InstitutionFilters
            search={search}
            onSearchChange={setSearch}
            subCounty={subCounty}
            onSubCountyChange={setSubCounty}
            service={service}
            onServiceChange={setService}
            ageGroup={ageGroup}
            onAgeGroupChange={setAgeGroup}
            onReset={handleReset}
            totalResults={filtered.length}
          />

          {filtered.length === 0 ? (
            <div className="mt-8 sm:mt-10 text-center bg-sand-100 rounded-2xl border border-brand-900/10 p-6 sm:p-10">
              <h2 className="text-lg sm:text-xl font-medium text-ink-900">No matching institutions found</h2>
              <p className="mt-2 text-sm text-ink-700">
                Try clearing one or more filters to view all registered member institutions.
              </p>
              <Button type="button" variant="primary" className="mt-5" onClick={handleReset}>
                Reset all filters
              </Button>
            </div>
          ) : (
            <div className="mt-6 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
              {filtered.map((inst) => (
                <div key={inst.slug} className="h-full">
                  <InstitutionCard institution={inst} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
