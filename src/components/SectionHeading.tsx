import { cn } from '../lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  description,
  align = 'left',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  const isDark = tone === 'dark';

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const idx = title.indexOf(accentWord);
    const before = title.slice(0, idx);
    const after = title.slice(idx + accentWord.length);
    return (
      <>
        {before}
        <em className={cn('italic font-normal', isDark ? 'text-sun-400' : 'text-brand-700')}>
          {accentWord}
        </em>
        {after}
      </>
    );
  };

  return (
    <div className={cn(align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl', className)}>
      {eyebrow && (
        <p
          className={cn(
            'text-xs font-semibold uppercase tracking-[0.14em] mb-3',
            isDark ? 'text-sun-400' : 'text-brand-700'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'text-[clamp(1.85rem,3.3vw,2.75rem)] font-semibold leading-[1.12]',
          isDark ? 'text-white' : 'text-ink-900'
        )}
      >
        {renderTitle()}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base md:text-lg leading-relaxed',
            isDark ? 'text-brand-50/90' : 'text-ink-700'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
