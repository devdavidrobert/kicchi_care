import { cn } from '../lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl', className)}>
      {eyebrow && (
        <p className="text-sm font-medium text-brand-700 mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold text-ink-900 leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base md:text-lg text-ink-700 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
