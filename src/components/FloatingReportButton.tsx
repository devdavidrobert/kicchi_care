import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function FloatingReportButton() {
  const [showTop, setShowTop] = useState(false);
  const { pathname } = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hideReport = pathname === '/report';

  return (
    <>
      {!hideReport && (
        <Link
          to="/report"
          className="fixed bottom-4 left-4 z-30 inline-flex items-center gap-2 rounded-full bg-brand-900 text-white px-4 py-2.5 text-xs sm:text-sm font-medium shadow-lg border border-white/15 hover:bg-brand-700 transition-colors min-h-[44px]"
        >
          <ShieldAlert className="w-4 h-4 text-sun-400 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">{t.nav.reportConcern}</span>
        </Link>
      )}

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-4 right-4 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white text-ink-900 border border-brand-900/15 shadow-lg hover:bg-brand-50 transition-colors cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
