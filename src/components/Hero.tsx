import { motion, useReducedMotion } from 'motion/react';
import { responsiveSrcSets, siteImages } from '../assets/media';
import { siteConfig } from '../content/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './Button';

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-brand-900 overflow-hidden pt-20 pb-28 md:pt-28 md:pb-36">
      {/* Crisp full-bleed Kisii highlands backdrop with dark-emerald contrast scrim */}
      <motion.img
        src={siteImages.heroBackdrop}
        srcSet={responsiveSrcSets[siteImages.heroBackdrop]}
        sizes="100vw"
        alt="Golden hour sunlight across the lush green hills of Kisii County, Kenya"
        width={1376}
        height={768}
        fetchPriority="high"
        initial={prefersReduced ? false : { scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: HERO_EASE }}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none will-change-transform"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-950/90 via-brand-900/62 to-brand-900/20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-brand-950/75 via-transparent to-brand-950/35 pointer-events-none"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-brand-950/35 md:hidden pointer-events-none" />
      <p className="absolute bottom-3 right-4 z-10 rounded-full bg-brand-950/65 px-2.5 py-1 text-[11px] font-medium text-white/90">
        Illustrative image
      </p>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: HERO_EASE }}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-sun-400 mb-4"
          >
            {t.hero.eyebrow}
          </motion.p>
          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: HERO_EASE }}
            className="text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold text-white leading-[1.05] tracking-tight"
          >
            {t.hero.headlineLead}{' '}
            <em className="italic font-normal text-sun-400">{t.hero.headlineAccent}</em>
          </motion.h1>
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: HERO_EASE }}
            className="mt-6 text-base md:text-lg text-brand-50/95 leading-relaxed max-w-xl"
          >
            {t.hero.subtext}
          </motion.p>
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: HERO_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button to="/get-involved#donate" variant="donate" size="lg">
              {t.hero.primaryCta}
            </Button>
            <Button
              to="/reintegration"
              variant="secondary"
              size="lg"
              className="border-white/45 text-white hover:bg-white/15 hover:border-white/70"
            >
              {t.hero.secondaryCta}
            </Button>
          </motion.div>
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: HERO_EASE }}
            className="mt-5 text-[13px] text-brand-100/90"
          >
            Registered CBO {siteConfig.registrationDetails.registrationNo} · {siteConfig.registrationDetails.act}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
