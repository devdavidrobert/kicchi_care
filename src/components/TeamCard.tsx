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
    <Card className="flex flex-col h-full">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-20 aspect-[4/5] rounded-xl overflow-hidden bg-brand-100/80 border border-brand-900/12 shrink-0 flex items-center justify-center">
          {member.photo && !imgFailed ? (
            <img
              src={member.photo}
              alt={`${member.name} portrait`}
              width={480}
              height={600}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <span className="font-[var(--font-display)] text-lg font-semibold text-brand-800">
              {getInitials(member.name)}
            </span>
          )}
        </div>
        <div className="min-w-0 pt-0.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-700 mb-1">
            {member.role}
          </p>
          <h3 className="text-xl font-semibold text-ink-900 leading-snug">{member.name}</h3>
          <p className="text-[13px] text-ink-600 mt-1">{member.affiliation}</p>
        </div>
      </div>
      <p className="text-sm text-ink-700 leading-relaxed flex-1 pt-3 border-t border-brand-900/10">
        {member.bio}
      </p>
    </Card>
  );
}
