import React from 'react';
import { Card } from './Card';
import { cn } from '../lib/utils';

interface IconCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  indexLabel?: string;
  footer?: React.ReactNode;
  className?: string;
}

export function IconCard({
  icon,
  title,
  description,
  indexLabel,
  footer,
  className,
}: IconCardProps) {
  return (
    <Card interactive className={cn('flex flex-col h-full', className)}>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="w-11 h-11 rounded-xl bg-sand-100 text-brand-700 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
          {icon}
        </div>
        {indexLabel && (
          <span className="text-sm font-medium text-ink-600 tabular-nums transition-colors group-hover:text-brand-700">
            {indexLabel}
          </span>
        )}
      </div>
      <h3 className="text-xl font-medium text-ink-900 mb-2.5 leading-snug">{title}</h3>
      <p className="text-sm md:text-base text-ink-700 leading-relaxed flex-1">{description}</p>
      {footer && <div className="mt-5 pt-4 border-t border-brand-900/10">{footer}</div>}
    </Card>
  );
}
