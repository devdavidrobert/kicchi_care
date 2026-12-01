import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { Button } from './Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';
import { useVolunteerModal } from '../context/VolunteerModalContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const { openVolunteerModal } = useVolunteerModal();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navLinks: Array<{ to?: string; label: string; isVolunteerTrigger?: boolean }> = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/programmes', label: t.nav.programmes },
    { label: t.nav.volunteer, isVolunteerTrigger: true },
    { to: '/members', label: t.nav.members },
    { to: '/reintegration', label: t.nav.reintegration },
    { to: '/get-involved', label: t.nav.getInvolved },
    { to: '/resources', label: 'Resources' },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-brand-900 text-white flex flex-col overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/15">
        <span className="font-[var(--font-display)] text-lg font-semibold tracking-tight">
          KICCHI-Care
        </span>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav className="flex-1 px-5 py-6 flex flex-col gap-1" aria-label="Mobile primary navigation">
        {navLinks.map((item) => {
          if (item.isVolunteerTrigger) {
            return (
              <button
                key="mobile-volunteer"
                type="button"
                onClick={() => {
                  onClose();
                  openVolunteerModal();
                }}
                className="px-4 py-3.5 rounded-xl text-lg font-medium min-h-[48px] flex items-center text-left text-brand-50 hover:bg-white/10 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            );
          }
          const to = item.to!;
          const active = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              onClick={onClose}
              className={`px-4 py-3.5 rounded-xl text-lg font-medium min-h-[48px] flex items-center transition-colors ${
                active ? 'bg-brand-700 text-white' : 'text-brand-50 hover:bg-white/10'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-5 border-t border-white/15 flex flex-col gap-3">
        <Button to="/get-involved#donate" variant="donate" size="lg" className="w-full" onClick={onClose}>
          {t.nav.donate}
        </Button>
      </div>
    </div>
  );
}
