import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

export function FloatingReportButton() {
  const { pathname } = useLocation();
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    setTyping(false);
  }, [pathname]);

  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) {
        setTyping(true);
      }
    };
    const onFocusOut = (e: FocusEvent) => {
      const next = e.relatedTarget as HTMLElement | null;
      if (!next || !/^(INPUT|TEXTAREA|SELECT)$/.test(next.tagName)) {
        setTyping(false);
      }
    };
    window.addEventListener('focusin', onFocusIn);
    window.addEventListener('focusout', onFocusOut);
    return () => {
      window.removeEventListener('focusin', onFocusIn);
      window.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  if (pathname === '/report') return null;

  return (
    <Link
      to="/report"
      aria-label="Report a child protection concern"
      className={`${
        typing ? 'hidden sm:inline-flex' : 'inline-flex'
      } fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 sm:bottom-5 sm:right-5 z-30 items-center gap-2 rounded-full bg-clay-600 px-3.5 py-2.5 sm:px-4 min-h-[44px] text-xs sm:text-sm font-semibold text-white shadow-lg hover:bg-clay-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-600`}
    >
      <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>Report a concern</span>
    </Link>
  );
}
