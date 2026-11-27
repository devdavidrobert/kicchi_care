/**
 * NOTE: Do NOT publish the number of children in residence per institution or any
 * identifying child data. All entries below are clearly marked sample placeholders
 * to be replaced with verified coalition member profiles before launch.
 */

export interface Institution {
  slug: string;
  name: string;
  subCounty: string;
  ward: string;
  registrationStatus: string;
  registrationNumber: string;
  ageGroups: string[];
  services: string[];
  summary: string;
  about: string;
  referralInstructions: string;
  contactPhone: string;
  contactEmail: string;
  isSamplePlaceholder: boolean;
}

export const memberInstitutions: Institution[] = [
  {
    slug: 'mwangaza-children-centre-placeholder',
    name: 'Mwangaza Family Support & Children’s Centre (Sample)',
    subCounty: 'Kitutu Chache South',
    ward: 'Kisii Central',
    registrationStatus: 'Registered',
    registrationNumber: '[ADD CCI REG. NO.]',
    ageGroups: ['Early Years (0–5)', 'Primary (6–13)', 'Adolescents (14–17)'],
    services: [
      'Temporary Care & Protection',
      'Family Tracing & Reunification',
      'Educational Support',
      'Reintegration Follow-up',
    ],
    summary:
      'Provides temporary safe shelter, school continuity, and family tracing support in Kisii Central.',
    about:
      'Sample placeholder profile. This registered institution partners with Kisii Children’s Services to offer short-term protective care while social workers assess family readiness and build safe reintegration plans.',
    referralInstructions:
      'Referrals are coordinated through the Sub-County Children’s Office or the coalition referral desk. Visits and photography require prior written safeguarding clearance.',
    contactPhone: '[ADD INSTITUTION PHONE]',
    contactEmail: '[ADD INSTITUTION EMAIL]',
    isSamplePlaceholder: true,
  },
  {
    slug: 'nyanchwa-hope-home-placeholder',
    name: 'Nyanchwa Community Care Home (Sample)',
    subCounty: 'Nyaribari Chache',
    ward: 'Nyanchwa',
    registrationStatus: 'Registered',
    registrationNumber: '[ADD CCI REG. NO.]',
    ageGroups: ['Primary (6–13)', 'Adolescents (14–17)'],
    services: [
      'Temporary Care & Protection',
      'Mentorship & Life Skills',
      'Psychosocial Counselling',
      'Caregiver Strengthening',
    ],
    summary:
      'Focuses on school-aged children’s wellbeing, life-skills mentorship, and caregiver mediation.',
    about:
      'Sample placeholder profile. Working with local schools and health clinics in Nyaribari Chache, this institution supports children transitioning into kinship or foster care.',
    referralInstructions:
      'Contact the institution coordinator or Children’s Services before arranging a referral assessment. Unannounced visits to residential areas are not permitted under safeguarding rules.',
    contactPhone: '[ADD INSTITUTION PHONE]',
    contactEmail: '[ADD INSTITUTION EMAIL]',
    isSamplePlaceholder: true,
  },
  {
    slug: 'bobasi-tumaini-shelter-placeholder',
    name: 'Bobasi Tumaini Care & Reintegration Centre (Sample)',
    subCounty: 'Bobasi',
    ward: 'Nyamache',
    registrationStatus: 'Registered',
    registrationNumber: '[ADD CCI REG. NO.]',
    ageGroups: ['Early Years (0–5)', 'Primary (6–13)'],
    services: [
      'Alternative Care Placement',
      'Nutrition & Health Referrals',
      'Family Tracing & Reunification',
      'Reintegration Follow-up',
    ],
    summary:
      'Supports early childhood nutrition referrals, kinship placement preparation, and post-reunification monitoring.',
    about:
      'Sample placeholder profile. Dedicated to family-first care reform in Bobasi Sub-County, assisting extended families with parenting guidance and community linkage.',
    referralInstructions:
      'Emergency protection referrals must go directly through the local Children’s Officer or police child protection desk.',
    contactPhone: '[ADD INSTITUTION PHONE]',
    contactEmail: '[ADD INSTITUTION EMAIL]',
    isSamplePlaceholder: true,
  },
  {
    slug: 'bonchari-umoja-home-placeholder',
    name: 'Bonchari Umoja Children’s Home (Sample)',
    subCounty: 'Bonchari',
    ward: 'Bogiakumu',
    registrationStatus: 'Registered',
    registrationNumber: '[ADD CCI REG. NO.]',
    ageGroups: ['Primary (6–13)', 'Adolescents (14–17)'],
    services: [
      'Temporary Care & Protection',
      'Educational Support',
      'Mentorship & Life Skills',
      'Community Sensitisation',
    ],
    summary:
      'Partners with Bonchari schools and faith groups to keep vulnerable learners in school and strengthen households.',
    about:
      'Sample placeholder profile. Focuses on preventing unnecessary family separation through community outreach, scholastic support, and structured transition planning.',
    referralInstructions:
      'Reach out via telephone or email for partnership, material donations, or authorised referral intake.',
    contactPhone: '[ADD INSTITUTION PHONE]',
    contactEmail: '[ADD INSTITUTION EMAIL]',
    isSamplePlaceholder: true,
  },
  {
    slug: 'bomachoge-care-network-placeholder',
    name: 'Bomachoge Amani Care Initiative (Sample)',
    subCounty: 'Bomachoge Borabu',
    ward: 'Magenche',
    registrationStatus: 'Registered',
    registrationNumber: '[ADD CCI REG. NO.]',
    ageGroups: ['Early Years (0–5)', 'Primary (6–13)', 'Adolescents (14–17)'],
    services: [
      'Alternative Care Placement',
      'Caregiver Strengthening',
      'Psychosocial Counselling',
      'Reintegration Follow-up',
    ],
    summary:
      'Trains foster and kinship caregivers and conducts scheduled household follow-up visits after placement.',
    about:
      'Sample placeholder profile. Champions family-based alternative care and supports caregivers with livelihood linkage and peer support circles.',
    referralInstructions:
      'All placements and case consultations are undertaken jointly with statutory Children’s Services.',
    contactPhone: '[ADD INSTITUTION PHONE]',
    contactEmail: '[ADD INSTITUTION EMAIL]',
    isSamplePlaceholder: true,
  },
  {
    slug: 'mugirango-upendo-centre-placeholder',
    name: 'South Mugirango Upendo Centre (Sample)',
    subCounty: 'South Mugirango',
    ward: 'Tabaka',
    registrationStatus: 'Registered',
    registrationNumber: '[ADD CCI REG. NO.]',
    ageGroups: ['Adolescents (14–17)', 'Youth Transition (18+)'],
    services: [
      'Mentorship & Life Skills',
      'Educational Support',
      'Psychosocial Counselling',
      'Reintegration Follow-up',
    ],
    summary:
      'Supports older adolescents and youth preparing for supported independent living or vocational pathways.',
    about:
      'Sample placeholder profile. Equips adolescents with life skills, vocational linkages, and family reconnection support as they transition toward adulthood.',
    referralInstructions:
      'Contact the centre office for vocational mentorship partnerships or authorised case referrals.',
    contactPhone: '[ADD INSTITUTION PHONE]',
    contactEmail: '[ADD INSTITUTION EMAIL]',
    isSamplePlaceholder: true,
  },
];

export const allSubCounties = Array.from(new Set(memberInstitutions.map((m) => m.subCounty))).sort();
export const allServices = Array.from(new Set(memberInstitutions.flatMap((m) => m.services))).sort();
export const allAgeGroups = Array.from(new Set(memberInstitutions.flatMap((m) => m.ageGroups)));
