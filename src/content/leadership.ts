export interface LeadershipMember {
  id: string;
  role: string;
  name: string;
  affiliation: string;
  bio: string;
  isPlaceholder: boolean;
}

export const governanceOverview = {
  highestBody: 'The General Meeting',
  highestBodyDescription:
    'Convening representatives from all registered member Charitable Children’s Institutions in Kisii County, the General Meeting sets coalition policy, approves annual reports, and elects the Executive Committee.',
  executiveDescription:
    'The Executive Committee oversees day-to-day coordination, safeguarding compliance, partner engagement, and financial accountability between General Meetings.',
};

export const leadershipTeam: LeadershipMember[] = [
  {
    id: 'chairperson',
    role: 'Chairperson',
    name: '[ADD CHAIRPERSON NAME]',
    affiliation: '[ADD MEMBER INSTITUTION]',
    bio: 'Provides strategic leadership, chairs Executive Committee and General Meetings, and represents the coalition with county and national stakeholders.',
    isPlaceholder: true,
  },
  {
    id: 'vice-chairperson',
    role: 'Vice-Chairperson',
    name: '[ADD VICE-CHAIRPERSON NAME]',
    affiliation: '[ADD MEMBER INSTITUTION]',
    bio: 'Supports coalition governance, coordinates member institution standards, and deputises for the Chairperson.',
    isPlaceholder: true,
  },
  {
    id: 'secretary',
    role: 'Secretary',
    name: '[ADD SECRETARY NAME]',
    affiliation: '[ADD MEMBER INSTITUTION]',
    bio: 'Maintains official coalition records, meeting minutes, membership registers, and correspondence with partners.',
    isPlaceholder: true,
  },
  {
    id: 'assistant-secretary',
    role: 'Assistant Secretary',
    name: '[ADD ASSISTANT SECRETARY NAME]',
    affiliation: '[ADD MEMBER INSTITUTION]',
    bio: 'Assists with member communications, safeguarding training logistics, and documentation.',
    isPlaceholder: true,
  },
  {
    id: 'treasurer',
    role: 'Treasurer',
    name: '[ADD TREASURER NAME]',
    affiliation: '[ADD MEMBER INSTITUTION]',
    bio: 'Oversees lawful resource mobilisation, banking controls, transparent financial reporting, and annual audit preparation.',
    isPlaceholder: true,
  },
  {
    id: 'committee-members',
    role: 'Executive Committee Members',
    name: '[ADD COMMITTEE MEMBER NAMES]',
    affiliation: 'Coalition Member Representatives',
    bio: 'Three elected committee representatives guiding programmes, safeguarding oversight, and community outreach across Kisii sub-counties.',
    isPlaceholder: true,
  },
];

export const constitutionalObjectives: string[] = [
  'Protect children’s rights and welfare across Kisii County in alignment with Kenyan law.',
  'Support children at risk of neglect, abuse, exploitation, homelessness, or family separation.',
  'Facilitate safe family tracing, reunification, and reintegration guided by the child’s best interests.',
  'Promote access to quality education, life skills, and psychosocial wellbeing.',
  'Work alongside families and caregivers on positive parenting, livelihoods, and safe home environments.',
  'Raise community awareness on child protection, early intervention, and family-based care.',
  'Build structured partnerships with schools, health providers, community leaders, and government agencies.',
  'Conduct lawful resource mobilisation with transparent financial and programme reporting.',
];
