import React from 'react';
import { responsiveSrcSets, siteImages } from '../assets/media';
import { KitengePatternOverlay } from './illustrations/EditorialIllustrations';

interface CTASectionProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function CTASection({ title, description, children }: CTASectionProps) {
  return (
    <section className="relative bg-brand-800 text-white py-20 md:py-24 overflow-hidden">
      <img
        src={siteImages.ctaLandscape}
        srcSet={responsiveSrcSets[siteImages.ctaLandscape]}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width={1376}
        height={768}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-40 pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-brand-900/80 via-brand-900/70 to-brand-950/85 pointer-events-none"
      />
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none text-white">
        <KitengePatternOverlay />
      </div>
      <p className="absolute bottom-3 right-4 z-10 rounded-full bg-brand-950/65 px-2.5 py-1 text-[11px] font-medium text-white/90 pointer-events-none">
        Illustrative image
      </p>
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-[clamp(1.85rem,3.3vw,2.75rem)] font-semibold text-white leading-[1.12]">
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
