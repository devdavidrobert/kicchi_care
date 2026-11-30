import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './Button';
import { AmbientCTACanvas } from './three/AmbientCTACanvas';

export function Hero() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-cream overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
      <AmbientCTACanvas />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="max-w-3xl"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-medium text-brand-700 mb-3">
            {t.hero.eyebrow}
          </p>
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
