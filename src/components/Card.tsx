import React from 'react';
import { cn } from '../lib/utils';

interface CardProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({ id, children, className, interactive = false }: CardProps) {
  return (
    <div
      id={id}
      className={cn(
        'bg-white rounded-2xl border border-brand-900/10 shadow-sm p-6 md:p-7 transition-all duration-300 ease-out',
        interactive && 'group hover:shadow-md hover:border-brand-600/25',
        className
      )}
    >
      {children}
    </div>
  );
}
