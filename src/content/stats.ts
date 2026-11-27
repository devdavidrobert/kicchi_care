export interface ImpactStat {
  id: string;
  label: string;
  value: number | null;
  placeholderDisplay: string;
  unit: string;
  context: string;
  isPlaceholder: boolean;
}

/**
 * NOTE: Never invent statistics. Update these configurable fields from verified
 * coalition records before launch. When value is null, the UI displays the
 * placeholder label transparently.
 */
export const impactStats: ImpactStat[] = [
  {
    id: 'members',
    label: 'Member Charitable Institutions',
    value: 6,
    placeholderDisplay: '[VERIFY MEMBER COUNT]',
    unit: 'registered CCIs (sample seeded)',
    context: 'Across sub-counties in Kisii County',
    isPlaceholder: true,
  },
  {
    id: 'children-supported',
    label: 'Children Supported Through Programmes',
    value: null,
    placeholderDisplay: '[ADD VERIFIED FIGURE]',
    unit: 'annual coalition reach',
    context: 'Education, nutrition, psychosocial & family support',
    isPlaceholder: true,
  },
  {
    id: 'reintegrations',
    label: 'Safe Family Reintegrations',
    value: null,
    placeholderDisplay: '[ADD VERIFIED FIGURE]',
    unit: 'children reunited with kin or alternative family care',
    context: 'Guided by statutory case plans and follow-up visits',
    isPlaceholder: true,
  },
  {
    id: 'caregivers-trained',
    label: 'Caregivers & Volunteers Trained',
    value: null,
    placeholderDisplay: '[ADD VERIFIED FIGURE]',
    unit: 'safeguarding & parenting workshops',
    context: 'Covering child protection, confidentiality & safe conduct',
    isPlaceholder: true,
  },
];
