export function KitengeDivider({
  tone = 'light',
  className = '',
}: {
  tone?: 'light' | 'brand';
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden border-y border-brand-900/12 ${
        tone === 'brand' ? 'bg-brand-950 text-sand-200/45' : 'bg-sand-100 text-clay-600/35'
      } ${className}`}
    >
      <svg
        className="w-full h-5 block"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id={`kitenge-band-${tone}`} width="44" height="20" patternUnits="userSpaceOnUse">
            <path d="M22 2L42 10L22 18L2 10Z" fill="none" stroke="currentColor" strokeWidth="1.35" />
            <circle cx="22" cy="10" r="2.4" fill="currentColor" />
            <circle cx="0" cy="10" r="1.6" fill="currentColor" />
            <circle cx="44" cy="10" r="1.6" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#kitenge-band-${tone})`} />
      </svg>
    </div>
  );
}
