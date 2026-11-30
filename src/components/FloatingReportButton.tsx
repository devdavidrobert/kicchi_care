import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function FloatingReportButton() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!showTop) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-4 right-4 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white text-ink-900 border border-brand-900/15 shadow-lg hover:bg-brand-50 transition-colors cursor-pointer"
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}
