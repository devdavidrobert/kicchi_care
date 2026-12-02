import { Link } from 'react-router-dom';
import { MapPin, Phone, ArrowRight } from 'lucide-react';
import { Institution } from '../content/members';
import { InstitutionLocationArt } from './InstitutionLocationArt';

export function InstitutionCard({ institution }: { institution: Institution }) {
  return (
    <article className="group bg-white rounded-2xl border border-brand-900/10 overflow-hidden shadow-sm flex flex-col h-full transition-[border-color,box-shadow] duration-300 ease-out hover:shadow-md hover:border-brand-600/25">
      <Link
        to={`/members/${institution.slug}`}
        className="relative w-full overflow-hidden block"
      >
        <InstitutionLocationArt ward={institution.ward} subCounty={institution.subCounty} />
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-ink-600 mb-2">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-700">
            {institution.registrationStatus}
          </span>
          <span aria-hidden="true">·</span>
          <span>{institution.subCounty}</span>
        </div>

        <h3 className="text-xl font-medium text-ink-900 leading-snug">
          <Link
            to={`/members/${institution.slug}`}
            className="hover:text-brand-700 transition-colors"
          >
            {institution.name}
          </Link>
        </h3>

        <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-ink-600">
          <MapPin className="w-3.5 h-3.5 text-brand-600 shrink-0" aria-hidden="true" />
          <span>
            {institution.ward}, {institution.subCounty}
          </span>
        </p>

        <p className="mt-3 text-sm text-ink-700 leading-relaxed flex-1">
          {institution.summary}
        </p>

        <p className="mt-4 pt-3 border-t border-brand-900/10 text-sm text-ink-600">
          <span className="font-semibold text-ink-900">Focus: </span>
          {institution.services.slice(0, 3).join(' · ')}
        </p>

        <div className="mt-4 pt-3 border-t border-brand-900/10 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-sm text-ink-600 truncate">
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{institution.contactPhone}</span>
          </span>
          <Link
            to={`/members/${institution.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900 whitespace-nowrap shrink-0"
          >
            View profile
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
