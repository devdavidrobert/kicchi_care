import { MapPin } from 'lucide-react';

interface InstitutionLocationArtProps {
  ward?: string;
  subCounty: string;
  detail?: boolean;
}

export function InstitutionLocationArt({
  ward,
  subCounty,
  detail = false,
}: InstitutionLocationArtProps) {
  return (
    <div
      className={`relative isolate flex w-full items-center justify-center overflow-hidden bg-sand-100 ${
        detail ? 'aspect-[21/9]' : 'aspect-[16/10]'
      }`}
      aria-label={`Location marker for ${ward ? `${ward}, ` : ''}${subCounty}, Kisii County`}
      role="img"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(11,61,52,.14) 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -left-12 -top-20 h-56 w-56 rounded-full border border-brand-700/10"
      />
      <div
        aria-hidden="true"
        className="absolute -right-10 -bottom-24 h-64 w-64 rounded-full border border-brand-700/10"
      />
      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
        <span
          className={`flex items-center justify-center rounded-full bg-white text-brand-700 shadow-sm ${
            detail ? 'h-16 w-16' : 'h-12 w-12'
          }`}
        >
          <MapPin className={detail ? 'h-8 w-8' : 'h-6 w-6'} aria-hidden="true" />
        </span>
        <span className="px-4">
          <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
            Kisii County · Kenya
          </span>
          <span className="mt-1 block text-sm font-medium text-ink-700">
            {ward ? `${ward} · ` : ''}{subCounty}
          </span>
        </span>
      </div>
    </div>
  );
}
