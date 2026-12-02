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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-24 sm:pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
            {/* Mission Column */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-flex items-center">
                <BrandLogo tone="dark" showSubtitle />
              </Link>
              <p className="mt-4 text-sm text-sand-100/90 leading-relaxed">
                {siteConfig.mission}
              </p>
              <p className="mt-4 text-sm text-sand-200">
                A community-based, non-profit initiative.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h2 className="text-sm font-semibold text-white mb-4 font-[var(--font-sans)]">
                Coalition Links
              </h2>
              <ul className="space-y-2.5 text-sm text-sand-100/90">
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
                    Reintegration &amp; Alternative Care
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
              <h2 className="text-sm font-semibold text-white mb-4 font-[var(--font-sans)]">
                Safeguarding &amp; Governance
              </h2>
              <ul className="space-y-2.5 text-sm text-sand-100/90">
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
              <p className="mt-5 text-sm text-sand-200 leading-relaxed">
                Immediate danger? Call emergency services or Childline Kenya on{' '}
                <span className="font-semibold text-white">{siteConfig.childlineNumber}</span>.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-sm font-semibold text-white mb-4 font-[var(--font-sans)]">
                Kisii Central Office
              </h2>
              <ul className="space-y-3 text-sm text-sand-100/90">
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
                  <div className="space-y-1">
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

          <div className="pt-6 space-y-3 text-sm text-sand-200">
            <p className="text-sm text-sand-200/90">
              Photography note: Illustrative landscape and community scenes shown across this site are temporary placeholders pending our consent-cleared documentary shoot in Kisii County. Under Article 9, resident children are never photographed or profiled.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p>
                © {year} {siteConfig.organizationName}. All rights reserved.
              </p>
              <p>
                Reg. {siteConfig.registrationNumber} · {siteConfig.location}
              </p>
              <div className="inline-flex items-center gap-2.5 sm:border-l sm:border-white/15 sm:pl-4">
                <img
                  src="/gryntor-technologies-logo.png"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                  loading="lazy"
                />
                <span className="text-xs text-sand-100/90">
                  Website by <span className="font-semibold text-white">Gryntor Technologies</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
