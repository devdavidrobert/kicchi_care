import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { responsiveSrcSets, siteImages } from '../assets/media';
import { useMediaQuery } from '../lib/useMediaQuery';
import { useShaderEligibility } from '../lib/useShaderEligibility';
import { cn } from '../lib/utils';
import auroraFrag from '../shaders/aurora.frag?raw';
import { KitengePatternOverlay } from './illustrations/EditorialIllustrations';

const ShaderBackdrop = lazy(() => import('./ShaderBackdrop'));

interface CTASectionProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

function CTAAuroraLayer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <ShaderBackdrop
      frag={auroraFrag}
      sessionKey="programmes-cta-aurora"
      className={cn(
        'absolute inset-0 h-full w-full transition-opacity duration-500',
        visible ? 'opacity-100' : 'opacity-0'
      )}
    />
  );
}

export function CTASection({ title, description, children }: CTASectionProps) {
  const isMd = useMediaQuery('(min-width: 768px)');
  const shaderEligible = useShaderEligibility();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, [isMd]);

  return (
    <section className="relative bg-brand-800 text-white py-12 md:py-24 overflow-hidden">
      {isMd && (
        <img
          ref={imgRef}
          src={siteImages.ctaLandscape}
          srcSet={responsiveSrcSets[siteImages.ctaLandscape]}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={1376}
          height={768}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40 pointer-events-none select-none"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-brand-900/80 via-brand-900/70 to-brand-950/85 pointer-events-none"
      />
      {imgLoaded && shaderEligible && (
        <Suspense fallback={null}>
          <CTAAuroraLayer />
        </Suspense>
      )}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none text-white">
        <KitengePatternOverlay />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-[clamp(1.85rem,3.3vw,2.75rem)] font-medium text-white leading-[1.12]">
          {title}
        </h2>
        <p className="mt-4 text-base md:text-lg text-sand-100/95 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
