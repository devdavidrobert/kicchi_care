import { UserRound } from 'lucide-react';
import { LeadershipMember } from '../content/leadership';
import { Card } from './Card';

export function TeamCard({ member }: { member: LeadershipMember }) {
  return (
    <Card className="flex flex-col h-full">
      <div className="flex items-center gap-3.5 mb-4">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            className="w-12 h-12 rounded-full object-cover object-top border border-brand-900/15 shrink-0"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-brand-50 border border-brand-900/10 text-brand-700 flex items-center justify-center shrink-0">
            <UserRound className="w-6 h-6" aria-hidden="true" />
          </div>
        )}
        <div className="min-w-0">
          <p className="text-xs font-semibold text-brand-700">{member.role}</p>
          <h3 className="text-lg font-semibold text-ink-900 leading-snug">{member.name}</h3>
        </div>
      </div>
      <p className="text-xs text-ink-500 mb-2">{member.affiliation}</p>
      <p className="text-sm text-ink-700 leading-relaxed flex-1">{member.bio}</p>
    </Card>
  );
}
