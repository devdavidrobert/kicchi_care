import React from 'react';
import { KitengePatternOverlay } from './illustrations/EditorialIllustrations';
import { AmbientCTACanvas } from './three/AmbientCTACanvas';

interface CTASectionProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function CTASection({ title, description, children }: CTASectionProps) {
  return (
    <section className="relative bg-brand-700 text-white py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none text-white">
        <KitengePatternOverlay />
      </div>
      <AmbientCTACanvas />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-white leading-tight">
          {title}
        </h2>
        <p className="mt-4 text-base md:text-lg text-brand-50/90 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
