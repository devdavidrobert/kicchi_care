import { ApproachStep } from '../content/reintegration';

export function Timeline({
  steps,
  detailed = false,
}: {
  steps: ApproachStep[];
  detailed?: boolean;
}) {
  return (
    <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8 lg:gap-10">
      {steps.map((step) => (
        <li
          key={step.stepNumber}
          className="group border-t-2 border-brand-900/15 hover:border-clay-600 pt-4 md:pt-6 flex flex-col transition-colors duration-300"
        >
          <div className="flex items-baseline gap-2.5 md:block mb-1.5 md:mb-0">
            <span className="font-[var(--font-display)] text-2xl md:text-4xl font-medium text-brand-700 tabular-nums leading-none md:mb-4 md:block shrink-0">
              {step.stepNumber}
            </span>
            <h3 className="text-lg md:text-xl font-medium text-ink-900 md:mb-2.5 leading-snug">
              {step.title}
            </h3>
          </div>
          <p className="text-sm md:text-base text-ink-700 leading-relaxed">
            {detailed ? step.detail : step.summary}
          </p>
        </li>
      ))}
    </ol>
  );
}
