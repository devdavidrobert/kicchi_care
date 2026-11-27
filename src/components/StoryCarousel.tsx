import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { StoryItem } from '../content/stories';

export function StoryCarousel({ stories }: { stories: StoryItem[] }) {
  const [index, setIndex] = useState(0);
  const current = stories[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % stories.length);
  };

  return (
    <div className="bg-white rounded-2xl border border-brand-900/10 shadow-sm p-6 md:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 text-xs text-ink-500">
        <div>
          <span className="font-semibold text-brand-700">{current.label}</span>
          <span aria-hidden="true"> · </span>
          <span>{current.anonymisedRegion}</span>
        </div>
        <span className="text-ink-500">{current.placeholderNotice}</span>
      </div>

      <div className="flex items-start gap-4">
        <Quote className="w-8 h-8 text-sun-500 shrink-0 hidden sm:block" aria-hidden="true" />
        <blockquote className="font-[var(--font-display)] text-xl md:text-2xl text-ink-900 leading-relaxed italic">
          {current.quote}
        </blockquote>
      </div>

      <div className="mt-6 pt-5 border-t border-brand-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-ink-700">
          <span className="font-semibold text-ink-900">Outcome: </span>
          {current.outcome}
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous story"
            className="w-11 h-11 rounded-full border border-brand-900/15 flex items-center justify-center text-ink-900 hover:bg-brand-50 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <span className="text-xs text-ink-500 px-2 tabular-nums">
            {index + 1} / {stories.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next story"
            className="w-11 h-11 rounded-full border border-brand-900/15 flex items-center justify-center text-ink-900 hover:bg-brand-50 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
