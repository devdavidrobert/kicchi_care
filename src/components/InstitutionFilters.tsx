import { useState } from 'react';
import { Search, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { allAgeGroups, allServices, allSubCounties } from '../content/members';

interface InstitutionFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  subCounty: string;
  onSubCountyChange: (value: string) => void;
  service: string;
  onServiceChange: (value: string) => void;
  ageGroup: string;
  onAgeGroupChange: (value: string) => void;
  onReset: () => void;
  totalResults: number;
}

export function InstitutionFilters({
  search,
  onSearchChange,
  subCounty,
  onSubCountyChange,
  service,
  onServiceChange,
  ageGroup,
  onAgeGroupChange,
  onReset,
  totalResults,
}: InstitutionFiltersProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const activeSelectCount = [subCounty, service, ageGroup].filter(Boolean).length;
  const hasFilters = Boolean(search || activeSelectCount > 0);

  return (
    <div className="bg-white rounded-2xl border border-brand-900/10 shadow-sm p-4 sm:p-5 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div>
          <label htmlFor="member-search" className="block text-sm font-semibold text-ink-700 mb-1.5">
            Search by name or ward
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="member-search"
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="e.g. Keumbu, Kiogoro"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 placeholder:text-ink-500 min-h-[44px]"
              />
            </div>
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              aria-expanded={filtersOpen}
              className="md:hidden inline-flex items-center gap-1.5 px-3.5 rounded-xl border border-brand-900/15 bg-sand-100 text-sm font-semibold text-brand-900 min-h-[44px] shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Filters{activeSelectCount > 0 ? ` (${activeSelectCount})` : ''}</span>
            </button>
          </div>
        </div>

        <div className={`${filtersOpen ? 'block' : 'hidden'} md:block`}>
          <label htmlFor="filter-subcounty" className="block text-sm font-semibold text-ink-700 mb-1.5">
            Sub-county
          </label>
          <select
            id="filter-subcounty"
            value={subCounty}
            onChange={(e) => onSubCountyChange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
          >
            <option value="">All sub-counties</option>
            {allSubCounties.map((sc) => (
              <option key={sc} value={sc}>
                {sc}
              </option>
            ))}
          </select>
        </div>

        <div className={`${filtersOpen ? 'block' : 'hidden'} md:block`}>
          <label htmlFor="filter-service" className="block text-sm font-semibold text-ink-700 mb-1.5">
            Service offered
          </label>
          <select
            id="filter-service"
            value={service}
            onChange={(e) => onServiceChange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
          >
            <option value="">All services</option>
            {allServices.map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
        </div>

        <div className={`${filtersOpen ? 'block' : 'hidden'} md:block`}>
          <label htmlFor="filter-age" className="block text-sm font-semibold text-ink-700 mb-1.5">
            Age group supported
          </label>
          <select
            id="filter-age"
            value={ageGroup}
            onChange={(e) => onAgeGroupChange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-base text-ink-900 min-h-[44px]"
          >
            <option value="">All age groups</option>
            {allAgeGroups.map((age) => (
              <option key={age} value={age}>
                {age}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-3.5 sm:mt-4 pt-3 border-t border-brand-900/10 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-600">
        <p className="tabular-nums">
          Showing <span className="font-semibold text-ink-900">{totalResults}</span> member{' '}
          {totalResults === 1 ? 'institution' : 'institutions'}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-brand-700 font-medium hover:underline underline-offset-4 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reset filters
          </button>
        )}
      </div>
    </div>
  );
}
