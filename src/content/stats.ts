export interface CoalitionStat {
  id: string;
  value: number | null;
  suffix?: string;
  label: string;
  detail: string;
}

/**
 * Publish a value only after coalition leadership verifies it (excluding sensitive child counts per Article 9).
 */
export const coalitionStats: CoalitionStat[] = [
  {
    id: 'member-ccis',
    value: null,
    label: 'Co-founding Member CCIs',
    detail: 'Registered institutions collaborating across Kisii County',
  },
  {
    id: 'years-heritage',
    value: null,
    suffix: '+',
    label: 'Years of Care Heritage',
    detail: 'Serving children and families in Kisii since 2000',
  },
  {
    id: 'sub-counties',
    value: null,
    label: 'Sub-Counties Reached',
    detail: 'Coordinated referrals across Kisii County',
  },
  {
    id: 'objectives',
    value: null,
    label: 'Constitutional Safeguards',
    detail: 'Aligned to Kenya’s Children Act & Article 9 policy',
  },
];
