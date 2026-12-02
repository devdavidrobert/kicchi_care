import { Link } from 'react-router-dom';
import { MapPin, Phone, ArrowRight } from 'lucide-react';
import { Institution } from '../content/members';

export function InstitutionCard({ institution }: { institution: Institution }) {
  return (
    <article className="group bg-white rounded-2xl border border-brand-900/10 overflow-hidden shadow-sm flex flex-col h-full transition-all duration-300 ease-out hover:shadow-lg hover:border-brand-600/25 hover:-translate-y-1">
      <Link
        to={`/members/${institution.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-brand-50 block"
      >
        <img
          src={institution.image}
          alt={institution.imageAlt}
          width={1080}
          height={675}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-950/35 via-transparent to-transparent pointer-events-none"
        />
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-ink-500 mb-2">
          <span className="font-semibold uppercase tracking-[0.12em] text-brand-700">
            {institution.registrationStatus}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{institution.subCounty}</span>
        </div>

        <h3 className="text-xl font-semibold text-ink-900 leading-snug">
          <Link
            to={`/members/${institution.slug}`}
            className="hover:text-brand-700 transition-colors"
          >
            {institution.name}
          </Link>
        </h3>

        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-ink-500">
          <MapPin className="w-3.5 h-3.5 text-brand-600 shrink-0" aria-hidden="true" />
          <span>
            {institution.ward}, {institution.subCounty}
          </span>
        </p>

        <p className="mt-3 text-sm text-ink-700 leading-relaxed flex-1">
          {institution.summary}
        </p>

        <p className="mt-4 pt-3 border-t border-brand-900/10 text-xs text-ink-500">
          <span className="font-semibold text-ink-900">Focus: </span>
          {institution.services.slice(0, 3).join(' · ')}
        </p>

        <div className="mt-4 pt-3 border-t border-brand-900/10 flex items-center justify-between gap-3">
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
      </div>
    </article>
  );
}
