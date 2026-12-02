import React from 'react';
import { cn } from '../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl border border-brand-900/10 shadow-sm p-6 md:p-7 transition-all duration-300 ease-out',
        interactive && 'group hover:shadow-lg hover:border-brand-600/25 hover:-translate-y-1',
        className
      )}
    >
      {children}
    </div>
  );
}
