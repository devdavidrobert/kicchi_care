export interface CoalitionStat {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  detail: string;
}

/**
 * Verified coalition milestones & statutory facts (excluding sensitive child counts per Article 9).
 */
export const coalitionStats: CoalitionStat[] = [
  {
    id: 'member-ccis',
    value: 4,
    label: 'Co-founding Member CCIs',
    detail: 'Registered institutions collaborating across Kisii County',
  },
  {
    id: 'years-heritage',
    value: 25,
    suffix: '+',
    label: 'Years of Care Heritage',
    detail: 'Serving children and families in Kisii since 2000',
  },
  {
    id: 'sub-counties',
    value: 9,
    label: 'Sub-Counties Reached',
    detail: 'Coordinated referrals across Kisii County',
  },
  {
    id: 'objectives',
    value: 8,
    label: 'Constitutional Safeguards',
    detail: 'Aligned to Kenya’s Children Act & Article 9 policy',
  },
];
