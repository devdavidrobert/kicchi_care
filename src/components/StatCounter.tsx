import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ImpactStat } from '../content/stats';

export function StatCounter({ stat }: { stat: ImpactStat }) {
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(stat.value ?? 0);
  const hasAnimatedRef = useRef(false);
  const elRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (stat.value === null) return;
    if (prefersReduced) {
      setDisplayValue(stat.value);
      return;
    }

    const node = elRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const target = stat.value as number;
          const duration = 800;
          const start = performance.now();

          const step = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(target * eased));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [stat.value, prefersReduced]);

  return (
    <div
      ref={elRef}
      className="bg-white rounded-2xl border border-brand-900/10 p-6 shadow-sm flex flex-col justify-between"
    >
      <div>
        <div className="text-2xl md:text-3xl font-semibold text-brand-700 font-[var(--font-display)] tabular-nums">
          {stat.value !== null ? displayValue : stat.placeholderDisplay}
        </div>
        <h3 className="mt-2 text-base font-semibold text-ink-900">{stat.label}</h3>
      </div>
      <div className="mt-3 pt-3 border-t border-brand-900/10 text-xs text-ink-500">
        <span>{stat.unit}</span>
        <span aria-hidden="true"> · </span>
        <span>{stat.context}</span>
      </div>
    </div>
  );
}
