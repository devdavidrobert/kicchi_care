import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

export function FloatingReportButton() {
  const { pathname } = useLocation();

  if (pathname === '/report') return null;

  return (
    <Link
      to="/report"
      aria-label="Report a child protection concern"
      className="hidden sm:inline-flex fixed bottom-5 right-5 z-30 items-center gap-2 rounded-full bg-clay-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-clay-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-600"
    >
      <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>Report a concern</span>
    </Link>
  );
}
