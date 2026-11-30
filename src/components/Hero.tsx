import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './Button';

export function Hero() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-cream overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
      {/* Generated Kisii highlands editorial backdrop */}
      <img
        src="/src/assets/images/kisii_hero_backdrop_1796001023078.jpg"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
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
        <motion.div
          className="max-w-2xl"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-ink-900 leading-[1.08] tracking-tight">
            {t.hero.headline}
          </h1>
          <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed max-w-2xl">
            {t.hero.subtext}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button to="/get-involved#donate" variant="donate" size="lg">
              {t.hero.primaryCta}
            </Button>
            <Button to="/reintegration" variant="secondary" size="lg">
              {t.hero.secondaryCta}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
