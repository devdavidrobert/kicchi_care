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
import { MotionItem, MotionStagger } from '../components/MotionSection';

export function MembersPage() {
  usePageMeta(
    'Member Institutions Directory',
    'Browse registered Kisii County Charitable Children’s Institutions in the KICCHI-Care coalition by sub-county, service, or age group.'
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
        inst.ward.toLowerCase().includes(q) ||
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
      <section className="relative bg-cream overflow-hidden pt-14 pb-16 md:py-22">
        <PageBackdrop src={siteImages.hillsPanorama} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Members' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
              Coalition directory · Kisii County
            </p>
            <h1 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-semibold text-ink-900 leading-[1.08]">
              Registered member institutions across <em className="italic font-normal text-brand-700">Kisii County</em>
            </h1>
            <p className="mt-4 text-base md:text-lg text-ink-700 leading-relaxed">
              Filter by sub-county, care service, or age group to connect with participating Charitable Children’s Institutions.
            </p>
          </div>

          <div className="mt-6 rounded-xl bg-white border border-brand-900/10 p-4 flex items-start gap-3 text-xs sm:text-sm text-ink-700 max-w-3xl">
            <ShieldCheck className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              In accordance with KICCHI-Care Article 9 child safeguarding standards, resident child counts and identifying child details are never published.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20 border-t border-brand-900/10">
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
            <div className="mt-10 text-center bg-cream rounded-2xl border border-brand-900/10 p-10">
              <h2 className="text-xl font-semibold text-ink-900">No matching institutions found</h2>
              <p className="mt-2 text-sm text-ink-700">
                Try clearing one or more filters to view all registered member institutions.
              </p>
              <Button type="button" variant="primary" className="mt-5" onClick={handleReset}>
                Reset all filters
              </Button>
            </div>
          ) : (
            <MotionStagger className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((inst) => (
                <MotionItem key={inst.slug} className="h-full">
                  <InstitutionCard institution={inst} />
                </MotionItem>
              ))}
            </MotionStagger>
          )}
        </div>
      </section>
    </>
  );
}
