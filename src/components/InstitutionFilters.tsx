import { Search, RotateCcw } from 'lucide-react';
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
  const hasFilters = Boolean(search || subCounty || service || ageGroup);

  return (
    <div className="bg-white rounded-2xl border border-brand-900/10 shadow-sm p-5 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="member-search" className="block text-[13px] font-semibold text-ink-700 mb-1.5">
            Search by name or ward
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              id="member-search"
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="e.g. Keumbu, Kiogoro, Kiamokama"
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 placeholder:text-ink-500 min-h-[44px]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="filter-subcounty" className="block text-[13px] font-semibold text-ink-700 mb-1.5">
            Sub-county
          </label>
          <select
            id="filter-subcounty"
            value={subCounty}
            onChange={(e) => onSubCountyChange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          >
            <option value="">All sub-counties</option>
            {allSubCounties.map((sc) => (
              <option key={sc} value={sc}>
                {sc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-service" className="block text-[13px] font-semibold text-ink-700 mb-1.5">
            Service offered
          </label>
          <select
            id="filter-service"
            value={service}
            onChange={(e) => onServiceChange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
          >
            <option value="">All services</option>
            {allServices.map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-age" className="block text-[13px] font-semibold text-ink-700 mb-1.5">
            Age group supported
          </label>
          <select
            id="filter-age"
            value={ageGroup}
            onChange={(e) => onAgeGroupChange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-brand-900/15 bg-cream/40 text-sm text-ink-900 min-h-[44px]"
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

      <div className="mt-4 pt-3 border-t border-brand-900/10 flex flex-wrap items-center justify-between gap-3 text-[13px] text-ink-600">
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
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset filters
          </button>
        )}
      </div>
    </div>
  );
}
