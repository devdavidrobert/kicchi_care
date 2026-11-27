import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../content/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/programmes', label: t.nav.programmes },
    { to: '/members', label: t.nav.members },
    { to: '/reintegration', label: t.nav.reintegration },
    { to: '/get-involved', label: t.nav.getInvolved },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-brand-900 focus:text-white focus:font-medium focus:shadow-lg"
      >
        Skip to content
      </a>

      {/* Desktop Utility Top Bar */}
      <div className="hidden lg:block bg-brand-900 text-brand-50 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-sun-400" aria-hidden="true" />
              <span>{siteConfig.location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-sun-400" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-sun-400" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/report" className="hover:text-sun-400 transition-colors underline underline-offset-4">
              {t.nav.reportConcern}
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-6">
          {/* Logo + Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 shrink-0"
              aria-hidden="true"
            >
              <rect width="36" height="36" rx="10" fill="#0b3d34" />
              <path
                d="M9 19L18 11L27 19"
                stroke="#f6b93b"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12.5 18V26H23.5V18"
                stroke="#effaf7"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="18" cy="21" r="2.5" fill="#1f9d82" />
            </svg>
            <span className="font-[var(--font-display)] text-lg md:text-xl font-semibold text-ink-900 tracking-tight group-hover:text-brand-700 transition-colors">
              {siteConfig.shortName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive =
                item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-brand-700 border-brand-600'
                      : 'text-ink-700 border-transparent hover:text-brand-700 hover:border-brand-500/40'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary Action & Mobile Menu Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              to="/get-involved#donate"
              variant="donate"
              size="sm"
              className="hidden sm:inline-flex"
            >
              {t.nav.donate}
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center p-2 rounded-full border border-brand-900/15 text-ink-900 hover:bg-brand-50 min-h-[44px] min-w-[44px] cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
