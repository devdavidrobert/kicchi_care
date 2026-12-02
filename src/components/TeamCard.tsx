import { useState } from 'react';
import { LeadershipMember } from '../content/leadership';
import { Card } from './Card';

function getInitials(name: string): string {
  const words = name
    .replace(/^(Bishop|Pastor)\s+/i, '')
    .trim()
    .split(/\s+/);
  return words
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
}

export function TeamCard({ member }: { member: LeadershipMember }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Card className="flex flex-col h-full p-4 sm:p-6">
      <div className="flex flex-row items-start gap-3.5 sm:gap-5 mb-3 sm:mb-4">
        <div className="w-16 sm:w-32 md:w-36 aspect-[4/5] rounded-xl overflow-hidden bg-sand-100 border border-brand-900/12 shrink-0 flex items-center justify-center">
          {member.photo && !imgFailed ? (
            <img
              src={member.photo}
              alt={`${member.name} portrait`}
              width={480}
              height={600}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <span className="font-[var(--font-display)] text-lg sm:text-2xl font-medium text-brand-800">
              {getInitials(member.name)}
            </span>
          )}
        </div>
        <div className="min-w-0 pt-0.5">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-clay-600 mb-1">
            {member.role}
          </p>
          <h3 className="text-lg sm:text-xl font-medium text-ink-900 leading-snug">{member.name}</h3>
          <p className="text-xs sm:text-sm text-ink-600 mt-1 leading-snug">{member.affiliation}</p>
        </div>
      </div>
      <p className="text-sm md:text-base text-ink-700 leading-relaxed flex-1 pt-3 sm:pt-4 border-t border-brand-900/10 line-clamp-3 sm:line-clamp-none">
        {member.bio}
      </p>
    </Card>
  );
}
