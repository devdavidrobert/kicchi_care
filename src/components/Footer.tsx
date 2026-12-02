import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../content/siteConfig';
import { BrandLogo } from './BrandLogo';
import { KitengeDivider } from './KitengeDivider';
import { KitengePatternOverlay } from './illustrations/EditorialIllustrations';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-brand-950 text-sand-100 overflow-hidden">
      <KitengeDivider tone="brand" />
      <div className="relative">
        <div className="absolute inset-0 opacity-[0.045] pointer-events-none text-white">
          <KitengePatternOverlay />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-8 md:pt-14 pb-20 sm:pb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 pb-6 md:pb-12 border-b border-white/15">
            {/* Mission Column */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-flex items-center">
                <BrandLogo tone="dark" showSubtitle />
              </Link>
              <p className="hidden md:block mt-4 text-sm text-sand-100/90 leading-relaxed">
                {siteConfig.mission}
              </p>
              <p className="hidden md:block mt-4 text-sm text-sand-200">
                A community-based, non-profit initiative.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h2 className="text-sm font-semibold text-white mb-2.5 md:mb-4 font-[var(--font-sans)]">
                Coalition Links
              </h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 md:block md:space-y-2.5 text-sm text-sand-100/90">
                <li>
                  <Link to="/about" className="hover:text-white underline-offset-4 hover:underline transition-colors">
                    About the Coalition
                  </Link>
                </li>
                <li>
                  <Link to="/programmes" className="hover:text-white underline-offset-4 hover:underline transition-colors">
                    What We Do
                  </Link>
                </li>
                <li>
                  <Link to="/members" className="hover:text-white underline-offset-4 hover:underline transition-colors">
                    Member Institutions
                  </Link>
                </li>
                <li>
                  <Link to="/reintegration" className="hover:text-white underline-offset-4 hover:underline transition-colors">
                    Reintegration &amp; Care
                  </Link>
                </li>
                <li>
                  <Link to="/volunteer" className="hover:text-white underline-offset-4 hover:underline transition-colors">
                    Volunteer With Us
                  </Link>
                </li>
                <li>
                  <Link to="/get-involved" className="hover:text-white underline-offset-4 hover:underline transition-colors">
                    Get Involved &amp; Donate
                  </Link>
                </li>
                <li>
                  <Link to="/resources" className="hover:text-white underline-offset-4 hover:underline transition-colors">
                    Governance &amp; Resources
                  </Link>
                </li>
              </ul>
            </div>

            {/* Safeguarding & Accountability */}
            <div>
              <h2 className="text-sm font-semibold text-white mb-2.5 md:mb-4 font-[var(--font-sans)]">
                Safeguarding &amp; Governance
              </h2>
              <ul className="space-y-1.5 md:space-y-2.5 text-sm text-sand-100/90">
                <li>
                  <Link to="/report" className="font-semibold text-white hover:text-sand-200 underline-offset-4 hover:underline transition-colors">
                    Report a Safeguarding Concern
                  </Link>
                </li>
                <li>
                  <Link to="/safeguarding" className="hover:text-white underline-offset-4 hover:underline transition-colors">
                    Child Safeguarding Policy (Article 9)
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-white underline-offset-4 hover:underline transition-colors">
                    Privacy &amp; Data Protection Notice
                  </Link>
                </li>
              </ul>
              <p className="mt-3 md:mt-5 text-sm text-sand-200 leading-relaxed">
                Immediate danger? Call emergency services or Childline Kenya on{' '}
                <a
                  href={`tel:${siteConfig.childlineNumber}`}
                  className="font-semibold text-white underline underline-offset-4 hover:text-sand-200"
                >
                  {siteConfig.childlineNumber}
                </a>
                .
              </p>
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-sm font-semibold text-white mb-2.5 md:mb-4 font-[var(--font-sans)]">
                Kisii Central Office
              </h2>
              <ul className="space-y-2 md:space-y-3 text-sm text-sand-100/90">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-sand-200 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{siteConfig.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-sand-200 shrink-0 mt-0.5" aria-hidden="true" />
                  <a href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`} className="hover:text-white underline-offset-4 hover:underline transition-colors">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-sand-200 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1 min-w-0">
                    <a href={`mailto:${siteConfig.email}`} className="block hover:text-white underline-offset-4 hover:underline transition-colors break-all">
                      {siteConfig.email}
                    </a>
                    <a
                      href={`mailto:${siteConfig.secondaryEmail}`}
                      className="block text-sm text-sand-200 hover:text-white underline-offset-4 hover:underline transition-colors break-all"
                    >
                      {siteConfig.secondaryEmail}
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-4 md:pt-6 space-y-2.5 sm:space-y-3 text-sm text-sand-200">
            <p className="hidden sm:block text-sm text-sand-200/90">
              Child safeguarding &amp; photography: Under Article 9 of our Constitution, resident children are never photographed or profiled on this website.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 text-xs sm:text-sm">
              <p>
                © {year} {siteConfig.organizationName}. All rights reserved.
              </p>
              <p>
                Reg. {siteConfig.registrationDetails.registrationNo}
                <span className="hidden sm:inline">
                  {' '}
                  (CBO · Reg. {siteConfig.registrationDetails.dateOfRegistration})
                </span>{' '}
                · {siteConfig.location}
              </p>
              <div className="sm:border-l sm:border-white/15 sm:pl-4 text-xs text-sand-100/90">
                Built and designed by <span className="font-semibold text-white">Gryntor Technologies</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
