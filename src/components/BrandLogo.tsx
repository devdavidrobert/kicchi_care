import { cn } from '../lib/utils';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

export function BrandLogo({
  tone = 'light',
  compact = false,
  showSubtitle = false,
  className,
}: BrandLogoProps) {
  const isDarkSurface = tone === 'dark';

  return (
    <span className={cn('inline-flex items-center gap-3 whitespace-nowrap shrink-0', className)}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          'shrink-0 transition-all duration-300',
          compact ? 'w-8 h-8' : 'w-9 h-9 md:w-10 md:h-10'
        )}
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="11"
          fill={isDarkSurface ? '#062822' : '#0b3d34'}
          stroke={isDarkSurface ? 'rgba(255,255,255,0.18)' : 'none'}
        />
        <path
          d="M11 26.5C11 19.6 15 15 20 15C25 15 29 19.6 29 26.5"
          stroke="#effaf7"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M15.2 27.5C15.8 22.8 17.7 20.2 20 20.2C22.3 20.2 24.2 22.8 24.8 27.5"
          stroke="#46b89c"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="20" cy="11.2" r="2.7" fill="#f6b93b" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-[var(--font-display)] text-lg md:text-xl font-semibold tracking-tight transition-colors',
            isDarkSurface ? 'text-white' : 'text-ink-900 group-hover:text-brand-700'
          )}
        >
          KICCHI-Care
        </span>
        {showSubtitle && (
          <span
            className={cn(
              'mt-1 text-[10px] font-semibold uppercase tracking-[0.14em]',
              isDarkSurface ? 'text-sun-400' : 'text-brand-700'
            )}
          >
            Kisii County Coalition
          </span>
        )}
      </span>
    </span>
  );
}
