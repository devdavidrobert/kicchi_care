import { ApproachStep } from '../content/reintegration';

export function Timeline({
  steps,
  detailed = false,
}: {
  steps: ApproachStep[];
  detailed?: boolean;
}) {
  return (
    <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {steps.map((step) => (
        <li
          key={step.stepNumber}
          className="bg-white rounded-2xl border border-brand-900/10 p-6 shadow-sm flex flex-col"
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-600 text-white text-sm font-semibold tabular-nums">
              {step.stepNumber}
            </span>
            <span className="text-xs text-ink-500 font-medium">Step {Number(step.stepNumber)} of 4</span>
          </div>
          <h3 className="text-xl font-semibold text-ink-900 mb-2">{step.title}</h3>
          <p className="text-sm text-ink-700 leading-relaxed">
            {detailed ? step.detail : step.summary}
          </p>
        </li>
      ))}
    </ol>
  );
}
