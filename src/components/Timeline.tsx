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
    <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {steps.map((step, idx) => (
        <motion.li
          key={step.stepNumber}
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="group bg-white rounded-2xl border border-brand-900/10 p-6 shadow-sm flex flex-col transition-all duration-300 hover:shadow-md hover:border-brand-600/25 hover:-translate-y-1"
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-600 text-white text-sm font-semibold tabular-nums transition-transform duration-300 group-hover:scale-105">
              {step.stepNumber}
            </span>
            <span className="text-xs text-ink-500 font-medium">Step {Number(step.stepNumber)} of 4</span>
          </div>
          <h3 className="text-xl font-semibold text-ink-900 mb-2">{step.title}</h3>
          <p className="text-sm text-ink-700 leading-relaxed">
            {detailed ? step.detail : step.summary}
          </p>
        </motion.li>
      ))}
    </ol>
  );
}
