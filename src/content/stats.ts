export interface CoalitionStat {
  id: string;
  value: number | null;
  suffix?: string;
  label: string;
  detail: string;
}

/**
 * Verified non-sensitive coalition figures directly backed by our published directory,
 * member founding histories, Kisii County jurisdiction, and CBO constitution
 * (excluding resident child counts per Article 9 child safeguarding standards).
 */
export const coalitionStats: CoalitionStat[] = [
  {
    id: 'member-ccis',
    value: 4,
    label: 'Co-founding Member CCIs',
    detail: 'Registered institutions listed in the Kisii County directory',
  },
  {
    id: 'years-heritage',
    value: 25,
    suffix: '+',
    label: 'Years of Care Heritage',
    detail: 'Earliest co-founding home serving Kisii families since 2000',
  },
  {
    id: 'sub-counties',
    value: 3,
    label: 'Host Sub-Counties in Kisii',
    detail: 'Nyaribari Chache, Nyaribari Masaba & Kisii Central, coordinating DCS referrals county-wide',
  },
  {
    id: 'core-values',
    value: 8,
    label: 'Constitutional Core Safeguards',
    detail: 'Binding Child Safety & Article 9 accountability commitments',
  },
];
