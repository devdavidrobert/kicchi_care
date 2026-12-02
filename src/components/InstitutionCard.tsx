import { Link } from 'react-router-dom';
import { MapPin, Phone, ArrowRight } from 'lucide-react';
import { Institution } from '../content/members';
import { Card } from './Card';

export function InstitutionCard({ institution }: { institution: Institution }) {
  return (
    <Card interactive className="flex flex-col h-full">
      <div className="flex items-center justify-between gap-2 text-xs text-ink-500 mb-3">
        <span className="font-semibold text-brand-700">
          {institution.registrationStatus}
        </span>
        <span aria-hidden="true">·</span>
        <span className="truncate">{institution.registrationNumber}</span>
      </div>

      <h3 className="text-xl font-semibold text-ink-900 leading-snug">
        {institution.name}
      </h3>

      <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-ink-500">
        <MapPin className="w-4 h-4 text-brand-600 shrink-0" aria-hidden="true" />
        <span>
          {institution.ward}, {institution.subCounty}
        </span>
      </p>

      <p className="mt-3 text-sm text-ink-700 leading-relaxed flex-1">
        {institution.summary}
      </p>

      <div className="mt-4 pt-4 border-t border-brand-900/10 space-y-2 text-xs text-ink-700">
        <p>
          <span className="font-semibold text-ink-900">Services: </span>
          {institution.services.join(' · ')}
        </p>
        <p>
          <span className="font-semibold text-ink-900">Age groups: </span>
          {institution.ageGroups.join(' · ')}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-brand-900/10 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-ink-500 truncate">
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
    </Card>
  );
}
