import { ApproachStep } from '../content/reintegration';

export function Timeline({
  steps,
  detailed = false,
}: {
  steps: ApproachStep[];
  detailed?: boolean;
}) {
  return (
    <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
      {steps.map((step) => (
        <li
          key={step.stepNumber}
          className="group border-t-2 border-brand-900/15 hover:border-clay-600 pt-6 flex flex-col transition-colors duration-300"
        >
          <span className="font-[var(--font-display)] text-4xl font-medium text-brand-700 tabular-nums leading-none mb-4">
            {step.stepNumber}
          </span>
          <h3 className="text-xl font-medium text-ink-900 mb-2.5 leading-snug">{step.title}</h3>
          <p className="text-sm md:text-base text-ink-700 leading-relaxed">
            {detailed ? step.detail : step.summary}
          </p>
        </li>
      ))}
    </ol>
  );
}
