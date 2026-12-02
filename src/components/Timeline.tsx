import { motion, useReducedMotion } from 'motion/react';
import { ApproachStep } from '../content/reintegration';

export function Timeline({
  steps,
  detailed = false,
}: {
  steps: ApproachStep[];
  detailed?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
      {steps.map((step, idx) => (
        <motion.li
          key={step.stepNumber}
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="group border-t-2 border-brand-900/15 hover:border-brand-600 pt-6 flex flex-col transition-colors duration-300"
        >
          <div className="flex items-baseline justify-between gap-3 mb-4">
            <span className="font-[var(--font-display)] text-4xl font-semibold text-brand-700 tabular-nums leading-none">
              {step.stepNumber}
            </span>
            <span className="text-[11px] uppercase tracking-[0.14em] text-ink-500 font-semibold">
              Step {Number(step.stepNumber)} / 4
            </span>
          </div>
          <h3 className="text-xl font-semibold text-ink-900 mb-2.5 leading-snug">{step.title}</h3>
          <p className="text-sm md:text-base text-ink-700 leading-relaxed">
            {detailed ? step.detail : step.summary}
          </p>
        </motion.li>
      ))}
    </ol>
  );
}
