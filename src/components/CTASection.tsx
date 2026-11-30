import React from 'react';
import { KitengePatternOverlay } from './illustrations/EditorialIllustrations';

interface CTASectionProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function CTASection({ title, description, children }: CTASectionProps) {
  return (
    <section className="relative bg-brand-800 text-white py-16 md:py-20 overflow-hidden">
      <img
        src="/src/assets/images/kisii_cta_landscape_1796001023831.jpg"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-35 pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brand-900/65 pointer-events-none"
      />
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none text-white">
        <KitengePatternOverlay />
      </div>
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
