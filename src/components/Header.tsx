import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu } from 'lucide-react';
import { siteConfig } from '../content/siteConfig';
import { Button } from './Button';
import { BrandLogo } from './BrandLogo';
import { MobileMenu } from './MobileMenu';

interface DropdownItem {
  to: string;
  label: string;
  description?: string;
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroVisible, setHeroVisible] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname === '/' : false
  );
  const [openMenu, setOpenMenu] = useState<'about' | 'involved' | null>(null);
  const { pathname } = useLocation();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!openMenu) return;
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [openMenu]);

  useEffect(() => {
    if (pathname !== '/') {
      setHeroVisible(false);
      return;
    }

    setHeroVisible(true);
    let intersectionObserver: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    const attachToHero = (hero: HTMLElement) => {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => setHeroVisible(entry.isIntersecting),
        { threshold: 0 }
      );
      intersectionObserver.observe(hero);
    };

    const existing = document.getElementById('home-hero');
    if (existing) {
      attachToHero(existing);
    } else {
      mutationObserver = new MutationObserver(() => {
        const hero = document.getElementById('home-hero');
        if (hero) {
          mutationObserver?.disconnect();
          attachToHero(hero);
        }
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      mutationObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, [pathname]);

  const showHeaderDonate =
    !pathname.startsWith('/get-involved') &&
    !pathname.startsWith('/report') &&
    !(pathname === '/' && heroVisible);

  const aboutItems: DropdownItem[] = [
    { to: '/about', label: 'About', description: 'Coalition story, leadership & governance' },
    { to: '/programmes', label: 'What We Do', description: 'Outreach, education & caregiver support' },
    { to: '/members', label: 'Our Members', description: 'Registered Kisii County CCIs' },
    { to: '/reintegration', label: 'Reintegration', description: 'Family-first care pathways' },
    { to: '/safeguarding', label: 'Safeguarding (Article 9)', description: 'Zero-tolerance protection policy' },
    { to: '/report', label: 'Report a concern', description: 'Confidential child protection reporting' },
  ];

  const involvedItems: DropdownItem[] = [
    { to: '/get-involved', label: 'Get Involved', description: 'Donate, partner, or refer a family' },
    { to: '/volunteer', label: 'Volunteer', description: 'Vetted volunteer roles & application' },
  ];

  const isAboutActive = ['/about', '/programmes', '/members', '/reintegration', '/safeguarding', '/report'].some(
    (p) => pathname.startsWith(p)
  );
  const isInvolvedActive = ['/get-involved', '/volunteer'].some((p) => pathname.startsWith(p));

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-brand-900 focus:text-white focus:font-medium focus:shadow-lg"
      >
        Skip to content
      </a>

      {/* Sticky Main Header with translucent blur and compact scroll transition */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-cream/85 backdrop-blur-md border-brand-900/12 shadow-sm'
            : 'bg-cream border-brand-900/10'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-6 transition-[height] duration-300 ${
            scrolled ? 'h-14 md:h-[60px]' : 'h-16 md:h-[72px]'
          }`}
        >
          {/* Zone 1: Unified Brand Lockup */}
          <Link to="/" className="group inline-flex items-center min-w-0">
            <BrandLogo tone="light" compact={scrolled} showSubtitle={!scrolled} />
          </Link>

          {/* Zone 2: Grouped 5-link Navigation (visible from lg: 1024px+ laptops) */}
          <nav
            ref={navRef}
            className="hidden lg:flex items-center gap-6"
            aria-label="Primary navigation"
          >
            <Link
              to="/"
              className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                pathname === '/'
                  ? 'text-brand-700 border-brand-600'
                  : 'text-ink-700 border-transparent hover:text-brand-700 hover:border-brand-500/40'
              }`}
            >
              Home
            </Link>

            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('about')}
              onMouseLeave={() => setOpenMenu((cur) => (cur === 'about' ? null : cur))}
            >
              <button
                type="button"
                onClick={() => setOpenMenu((cur) => (cur === 'about' ? null : 'about'))}
                aria-expanded={openMenu === 'about'}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isAboutActive
                    ? 'text-brand-700 border-brand-600'
                    : 'text-ink-700 border-transparent hover:text-brand-700'
                }`}
              >
                <span>About</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'about' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openMenu === 'about' && (
                <div
                  role="menu"
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="bg-white rounded-2xl border border-brand-900/10 shadow-xl p-2 space-y-0.5">
                    {aboutItems.map((item) => {
                      const active = pathname.startsWith(item.to);
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          role="menuitem"
                          onClick={() => setOpenMenu(null)}
                          className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                            active
                              ? 'bg-brand-50 text-brand-800'
                              : 'text-ink-900 hover:bg-cream'
                          }`}
                        >
                          <p className="text-sm font-semibold leading-snug">{item.label}</p>
                          {item.description && (
                            <p className="text-sm text-ink-600 mt-0.5 leading-snug">{item.description}</p>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Get Involved Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('involved')}
              onMouseLeave={() => setOpenMenu((cur) => (cur === 'involved' ? null : cur))}
            >
              <button
                type="button"
                onClick={() => setOpenMenu((cur) => (cur === 'involved' ? null : 'involved'))}
                aria-expanded={openMenu === 'involved'}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isInvolvedActive
                    ? 'text-brand-700 border-brand-600'
                    : 'text-ink-700 border-transparent hover:text-brand-700'
                }`}
              >
                <span>Get Involved</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'involved' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openMenu === 'involved' && (
                <div
                  role="menu"
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="bg-white rounded-2xl border border-brand-900/10 shadow-xl p-2 space-y-0.5">
                    {involvedItems.map((item) => {
                      const active = pathname === item.to;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          role="menuitem"
                          onClick={() => setOpenMenu(null)}
                          className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                            active
                              ? 'bg-brand-50 text-brand-800'
                              : 'text-ink-900 hover:bg-cream'
                          }`}
                        >
                          <p className="text-sm font-semibold leading-snug">{item.label}</p>
                          {item.description && (
                            <p className="text-sm text-ink-600 mt-0.5 leading-snug">{item.description}</p>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/resources"
              className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                pathname.startsWith('/resources')
                  ? 'text-brand-700 border-brand-600'
                  : 'text-ink-700 border-transparent hover:text-brand-700 hover:border-brand-500/40'
              }`}
            >
              Resources
            </Link>

            <Link
              to="/contact"
              className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                pathname.startsWith('/contact')
                  ? 'text-brand-700 border-brand-600'
                  : 'text-ink-700 border-transparent hover:text-brand-700 hover:border-brand-500/40'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Zone 3: Primary Action & Mobile Menu Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            {showHeaderDonate && (
              <Button
                to="/get-involved#donate"
                variant="donate"
                size="sm"
                className="hidden sm:inline-flex"
              >
                Donate
              </Button>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-full border border-brand-900/15 text-ink-900 hover:bg-brand-50 min-h-[44px] min-w-[44px] cursor-pointer"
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
