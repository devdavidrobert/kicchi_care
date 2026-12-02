import { responsiveSrcSets, siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './Button';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-brand-950 overflow-hidden pt-18 pb-26 md:pt-26 md:pb-34">
      {/* Full-bleed Kisii highlands backdrop with dark-emerald contrast scrim */}
      <img
        src={siteImages.heroBackdrop}
        srcSet={responsiveSrcSets[siteImages.heroBackdrop]}
        sizes="100vw"
        alt="Golden hour sunlight across the lush green hills of Kisii County, Kenya"
        width={1376}
        height={768}
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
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
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sand-200 mb-4">
            {t.hero.eyebrow}
          </p>
          <h1 className="text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium text-white leading-[1.05] tracking-[-0.02em]">
            {t.hero.headlineLead}{' '}
            <em className="italic font-normal text-sand-100">{t.hero.headlineAccent}</em>
          </h1>
          <p className="mt-6 text-base md:text-lg text-sand-100/95 leading-relaxed max-w-xl">
            {t.hero.subtext}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button to="/get-involved#donate" variant="donate" size="lg">
              {t.hero.primaryCta}
            </Button>
            <Button
              to="/reintegration"
              variant="secondary"
              size="lg"
              className="border-white/50 text-white hover:bg-white/15 hover:border-white/75"
            >
              {t.hero.secondaryCta}
            </Button>
          </div>
          <p className="mt-5 text-sm text-sand-200">
            Registered CBO {siteConfig.registrationDetails.registrationNo} · {siteConfig.registrationDetails.act}
          </p>
        </div>
      </div>
    </section>
  );
}
