export interface ApproachStep {
  stepNumber: string;
  title: string;
  summary: string;
  detail: string;
}

export const approachSteps: ApproachStep[] = [
  {
    stepNumber: '01',
    title: 'Identify and refer',
    summary: 'Early identification through communities, schools, and statutory officers.',
    detail:
      'When a child faces neglect, bereavement, abuse, or separation, local leaders, schools, or family members alert statutory Children’s Services or a registered member institution for safe emergency response.',
  },
  {
    stepNumber: '02',
    title: 'Assess and plan',
    summary: 'Thorough child and family assessment guided by the child’s best interests.',
    detail:
      'Authorised social workers and Children’s Officers assess the child’s immediate health, educational, and emotional needs while tracing relatives and evaluating home safety.',
  },
  {
    stepNumber: '03',
    title: 'Reunify or place in family-based care',
    summary: 'Prioritising safe return to parents, kinship, or approved family alternatives.',
    detail:
      'Institutional care is used strictly as a temporary last resort. Whenever safe, children return to their parents or extended kin, or are placed in approved family-based care with legal oversight.',
  },
  {
    stepNumber: '04',
    title: 'Follow up and support',
    summary: 'Ongoing home visits, parenting guidance, and school continuity.',
    detail:
      'Following placement, member social workers conduct regular follow-up visits, coordinate school and health support, and link caregivers to local livelihood and parenting groups.',
  },
];

export const alternativeCareOptions = [
  {
    title: 'Kinship Care',
    description:
      'Care provided by extended family members—such as grandparents, aunts, uncles, or older siblings—keeping children connected to their roots and community.',
  },
  {
    title: 'Foster Care',
    description:
      'Temporary placement with vetted, trained foster families approved by statutory authorities when a child cannot safely remain with birth or extended family.',
  },
  {
    title: 'Guardianship',
    description:
      'A formal legal arrangement granting a responsible adult parental responsibility for a child’s care, schooling, and protection under Kenyan law.',
  },
  {
    title: 'Supported Independent Living',
    description:
      'Structured transitional housing, mentorship, and vocational readiness for older adolescents preparing to step safely into adulthood.',
  },
  {
    title: 'Adoption',
    description:
      'Permanent legal family placement facilitated strictly through registered adoption societies and Kenyan courts when reunification is not possible.',
  },
];

export const familySupportAreas = [
  {
    title: 'Positive Parenting Guidance',
    description: 'Practical workshops and peer circles helping caregivers nurture children safely without harsh discipline.',
  },
  {
    title: 'Livelihood & Household Linkages',
    description: 'Referrals to county social protection programmes, self-help groups, and skills training so poverty alone never separates a family.',
  },
  {
    title: 'Education Continuity',
    description: 'Support with school enrolment, uniforms, learning materials, and teacher coordination.',
  },
  {
    title: 'Psychosocial Counselling',
    description: 'Confidential emotional support for both children and caregivers navigating grief, trauma, or transition.',
  },
];

export const reintegrationFaqs = [
  {
    question: 'Why does KICCHI CARE prioritise family-based care over long-term institutional stay?',
    answer:
      'Research and Kenya’s National Care Reform Strategy consistently show that children thrive best in safe, loving family environments. Registered Charitable Children’s Institutions play an important protective role during emergencies or transitions, but residential care should remain temporary and a last resort.',
  },
  {
    question: 'Who decides whether a child is ready to return home or enter alternative care?',
    answer:
      'No institution makes placement decisions alone. All reintegration and alternative care decisions follow Kenyan law (including the Children Act, 2022) and are made jointly with the Department of Children’s Services and other relevant government authorities.',
  },
  {
    question: 'How do you ensure a home is safe before reunification?',
    answer:
      'Qualified social workers carry out structured family tracing, home environment checks, caregiver readiness interviews, and school availability assessments before any transition begins. If risks remain, alternative family-based options are explored.',
  },
  {
    question: 'What happens if a reunified family faces renewed financial or social hardship?',
    answer:
      'Follow-up monitoring continues after placement. Families can reach out to their assigned case worker for mediation, counselling referrals, educational assistance, or linkage to community and county support schemes.',
  },
  {
    question: 'Can members of the public visit a Charitable Children’s Institution unannounced?',
    answer:
      'To protect children’s dignity, privacy, and safety, unannounced visits and unauthorised photography inside residential facilities are prohibited. All visits must be scheduled in advance and follow our Child Safeguarding Policy.',
  },
];
