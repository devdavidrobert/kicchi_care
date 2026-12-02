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
      className={`w-full overflow-hidden border-y border-brand-900/10 ${
        tone === 'brand' ? 'bg-brand-900 text-sun-400/50' : 'bg-cream text-brand-700/25'
      } ${className}`}
    >
      <svg
        className="w-full h-3.5 block"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id={`kitenge-band-${tone}`} width="36" height="14" patternUnits="userSpaceOnUse">
            <path d="M18 1L34 7L18 13L2 7Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="18" cy="7" r="2" fill="currentColor" />
            <circle cx="0" cy="7" r="1.4" fill="currentColor" />
            <circle cx="36" cy="7" r="1.4" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#kitenge-band-${tone})`} />
      </svg>
    </div>
  );
}
