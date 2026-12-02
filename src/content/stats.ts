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
    detail: 'Member homes serving Kisii families continuously since 2000',
  },
  {
    id: 'sub-counties',
    value: 9,
    label: 'Kisii Sub-Counties Covered',
    detail: 'Coordinated family tracing and statutory referral pathways',
  },
  {
    id: 'core-values',
    value: 8,
    label: 'Constitutional Core Safeguards',
    detail: 'Binding Child Safety & Article 9 accountability commitments',
  },
];
