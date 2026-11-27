import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './Button';
import { HeroCommunityIllustration } from './illustrations/EditorialIllustrations';

export function Hero() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-cream overflow-hidden pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            className="lg:col-span-6"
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
            <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed max-w-xl">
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

          <motion.div
            className="lg:col-span-6"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative rounded-3xl bg-white/80 border border-brand-900/10 p-4 sm:p-6 shadow-sm">
              <HeroCommunityIllustration className="w-full h-auto" />
              <p className="mt-2 text-xs text-ink-500 text-center">
                Illustrated community care scene · Non-identifiable imagery in line with Article 9 safeguarding
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
