import { Link, useLocation } from 'react-router-dom';
import { HandHeart, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function MobileStickyBar() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const isSafeguardingContext =
    pathname.startsWith('/safeguarding') ||
    pathname.startsWith('/members') ||
    pathname.startsWith('/reintegration');

  return (
    <div
      className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-cream/95 backdrop-blur-md border-t border-brand-900/15 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(20,33,31,0.08)]"
      role="region"
      aria-label="Quick actions"
    >
      <div className="flex items-center gap-2.5">
        {pathname !== '/report' && (
          <Link
            to="/report"
            className={`inline-flex items-center justify-center gap-1.5 rounded-full min-h-[44px] px-4 text-sm font-semibold transition-colors ${
              isSafeguardingContext
                ? 'flex-1 bg-clay-600 text-white hover:bg-clay-700'
                : 'border border-clay-600/35 bg-white text-clay-600 hover:bg-clay-100/50'
            }`}
          >
            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.reportConcern}</span>
          </Link>
        )}

        <Link
          to="/get-involved#donate"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full min-h-[44px] px-4 bg-gold text-ink-900 text-sm font-semibold hover:bg-sun-400 shadow-sm transition-colors"
        >
          <HandHeart className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.nav.donate}</span>
        </Link>
      </div>
    </div>
  );
}
