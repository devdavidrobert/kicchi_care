import { Building2, Landmark, Church, GraduationCap, HeartPulse } from 'lucide-react';
import { siteConfig } from '../content/siteConfig';

const icons = [Building2, Landmark, Church, GraduationCap, HeartPulse];

export function PartnersStrip() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {siteConfig.partners.map((partner, idx) => {
        const Icon = icons[idx % icons.length];
        return (
          <div
            key={partner.name}
            className="bg-white rounded-2xl border border-brand-900/10 p-5 flex flex-col gap-2.5"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-sm font-semibold text-ink-900 leading-snug">{partner.name}</h3>
            <p className="text-xs text-ink-500 leading-relaxed">{partner.role}</p>
          </div>
        );
      })}
    </div>
  );
}
