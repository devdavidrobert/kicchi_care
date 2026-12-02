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

  const roofStroke = isDarkSurface ? '#FFFAF2' : '#0B3D34';
  const cradleStroke = isDarkSurface ? '#E8DCC6' : '#126655';
  const accentColor = isDarkSurface ? '#E3A72F' : '#C98A1C';

  return (
    <span className={cn('inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0', className)}>
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          'shrink-0 transition-all duration-300',
          compact ? 'w-8 h-8' : 'w-9 h-9 md:w-10 md:h-10'
        )}
        aria-hidden="true"
      >
        {/* Minimalist sanctuary gable arch */}
        <path
          d="M5.5 22.5C11.4 15.2 16.9 10.4 22 7C27.1 10.4 32.6 15.2 38.5 22.5"
          stroke={roofStroke}
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Cradling family & community arc */}
        <path
          d="M10 26.8C11.7 33.4 16.4 37.2 22 37.2C27.6 37.2 32.3 33.4 34 26.8"
          stroke={cradleStroke}
          strokeWidth="2.15"
          strokeLinecap="round"
        />

        {/* Child figure & uplifting heart-line */}
        <circle cx="22" cy="17.8" r="2.7" fill={accentColor} />
        <path
          d="M16.8 24.4C18.5 22.3 20.2 21.4 22 21.4C23.8 21.4 25.5 22.3 27.2 24.4"
          stroke={accentColor}
          strokeWidth="2.15"
          strokeLinecap="round"
        />
        <path
          d="M22 21.7V29"
          stroke={accentColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-[var(--font-display)] text-lg md:text-xl font-semibold tracking-tight transition-colors',
            isDarkSurface ? 'text-white' : 'text-ink-900 group-hover:text-brand-700'
          )}
        >
          KICCHI <span className={isDarkSurface ? 'text-gold' : 'text-brand-700'}>CARE</span>
        </span>
        {showSubtitle && (
          <span
            className={cn(
              'mt-1 text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.12em]',
              isDarkSurface ? 'text-sand-200/90' : 'text-brand-700/90'
            )}
          >
            Reform and Reintegration CBO
          </span>
        )}
      </span>
    </span>
  );
}
