import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { responsiveSrcSets, siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { useShaderEligibility } from '../lib/useShaderEligibility';
import { cn } from '../lib/utils';
import hazeFrag from '../shaders/haze.frag?raw';
import { Button } from './Button';

const ShaderBackdrop = lazy(() => import('./ShaderBackdrop'));

function HeroHazeLayer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <ShaderBackdrop
      frag={hazeFrag}
      className={cn(
        'absolute inset-0 h-full w-full transition-opacity duration-500',
        visible ? 'opacity-100' : 'opacity-0'
      )}
    />
  );
}

export function Hero() {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const eligible = useShaderEligibility();

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, []);

  return (
    <section id="home-hero" className="relative bg-brand-950 overflow-hidden pt-10 pb-18 sm:pt-14 sm:pb-22 md:pt-26 md:pb-34">
      {/* Full-bleed Kisii highlands backdrop with dark-emerald contrast scrim */}
      <img
        ref={imgRef}
        src={siteImages.heroBackdrop}
        srcSet={responsiveSrcSets[siteImages.heroBackdrop]}
        sizes="100vw"
        alt="Golden hour sunlight across the lush green hills of Kisii County, Kenya"
        width={1376}
        height={768}
        fetchPriority="high"
        onLoad={() => setImgLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      {imgLoaded && eligible && (
        <Suspense fallback={null}>
          <HeroHazeLayer />
        </Suspense>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-950/92 via-brand-900/68 to-brand-900/24 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-brand-950/35 pointer-events-none"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-brand-950/35 md:hidden pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sand-200 mb-3 sm:mb-4">
            Kisii Central · Kisii County, Kenya
          </p>
          <h1 className="text-[clamp(2rem,5.2vw,4.5rem)] font-medium text-white leading-[1.06] tracking-[-0.02em]">
            Every child belongs in a{' '}
            <em className="italic font-normal text-sand-100">family.</em>
          </h1>
          <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-sand-100/95 leading-relaxed max-w-xl">
            A coalition of registered Kisii County Children Charitable Institutions working together to care for children in need of care and protection, strengthen families, and support safe reintegration.
          </p>
          <div className="mt-6 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <Button to="/get-involved#donate" variant="donate" size="lg">
              Donate
            </Button>
            <Button
              to="/reintegration"
              variant="secondary"
              size="lg"
              className="border-white/50 text-white hover:bg-white/15 hover:border-white/75"
            >
              Learn how we work
            </Button>
          </div>
          <p className="mt-4 sm:mt-5 text-xs sm:text-sm text-sand-200">
            Registered CBO {siteConfig.registrationDetails.registrationNo}
            <span className="hidden sm:inline"> · {siteConfig.registrationDetails.act}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
