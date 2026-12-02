import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './Button';

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-cream overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
      {/* Generated Kisii highlands editorial backdrop with gentle entry settle */}
      <motion.img
        src="/src/assets/images/kisii_hero_backdrop_1796001023078.jpg"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        initial={prefersReduced ? false : { scale: 1.07, opacity: 0.88 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: HERO_EASE }}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none will-change-transform"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/82 to-cream/40 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-cream/65 via-transparent to-cream/25 pointer-events-none"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: HERO_EASE }}
            className="text-4xl sm:text-5xl md:text-6xl font-semibold text-ink-900 leading-[1.08] tracking-tight"
          >
            {t.hero.headline}
          </motion.h1>
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: HERO_EASE }}
            className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed max-w-2xl"
          >
            {t.hero.subtext}
          </motion.p>
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: HERO_EASE }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button to="/get-involved#donate" variant="donate" size="lg">
              {t.hero.primaryCta}
            </Button>
            <Button to="/reintegration" variant="secondary" size="lg">
              {t.hero.secondaryCta}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
