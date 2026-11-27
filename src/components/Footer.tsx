import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldAlert } from 'lucide-react';
import { siteConfig } from '../content/siteConfig';
import { KitengePatternOverlay } from './illustrations/EditorialIllustrations';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-brand-900 text-brand-50 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none text-white">
        <KitengePatternOverlay />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Mission Column */}
          <div className="lg:col-span-1">
            <p className="font-[var(--font-display)] text-xl font-semibold text-white">
              {siteConfig.shortName}
            </p>
            <p className="mt-1 text-xs text-sun-400 font-medium">
              {siteConfig.organizationName}
            </p>
            <p className="mt-4 text-sm text-brand-50/90 leading-relaxed">
              {siteConfig.mission}
            </p>
            <p className="mt-4 text-xs text-brand-100/80">
              A community-based, non-profit initiative.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4 font-[var(--font-sans)]">
              Coalition Links
            </h2>
            <ul className="space-y-2.5 text-sm text-brand-50/90">
              <li>
                <Link to="/about" className="hover:text-sun-400 transition-colors">
                  About the Coalition
                </Link>
              </li>
              <li>
                <Link to="/programmes" className="hover:text-sun-400 transition-colors">
                  What We Do
                </Link>
              </li>
              <li>
                <Link to="/members" className="hover:text-sun-400 transition-colors">
                  Member Institutions
                </Link>
              </li>
              <li>
                <Link to="/reintegration" className="hover:text-sun-400 transition-colors">
                  Reintegration &amp; Alternative Care
                </Link>
              </li>
              <li>
                <Link to="/get-involved" className="hover:text-sun-400 transition-colors">
                  Get Involved &amp; Donate
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-sun-400 transition-colors">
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
            <ul className="space-y-2.5 text-sm text-brand-50/90">
              <li>
                <Link
                  to="/report"
                  className="inline-flex items-center gap-1.5 text-sun-400 font-medium hover:underline underline-offset-4"
                >
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Report a child protection concern
                </Link>
              </li>
              <li>
                <Link to="/safeguarding" className="hover:text-sun-400 transition-colors">
                  Child Safeguarding Policy (Article 9)
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-sun-400 transition-colors">
                  Privacy &amp; Data Protection Notice
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs text-brand-100/80 leading-relaxed">
              Immediate danger? Call emergency services or Childline Kenya on{' '}
              <span className="font-semibold text-white">{siteConfig.childlineNumber}</span> (verify before launch).
            </p>
          </div>

          {/* Contact & Socials */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4 font-[var(--font-sans)]">
              Kisii Central Office
            </h2>
            <ul className="space-y-3 text-sm text-brand-50/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sun-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-sun-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-sun-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </li>
            </ul>

            <div className="mt-5">
              <p className="text-xs text-brand-100/80 mb-2">Social Channels (Placeholders)</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-brand-50/85">
                <span>Facebook</span>
                <span aria-hidden="true">·</span>
                <span>X</span>
                <span aria-hidden="true">·</span>
                <span>Instagram</span>
                <span aria-hidden="true">·</span>
                <span>YouTube</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-brand-100/80">
          <p>
            © {year} {siteConfig.organizationName}. All rights reserved.
          </p>
          <p>
            Reg. {siteConfig.registrationNumber} · {siteConfig.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
