export interface LeadershipMember {
  id: string;
  role: string;
  name: string;
  affiliation: string;
  bio: string;
  photo?: string;
}

export const founderBiography = {
  name: 'Bishop Robert Nyamwange',
  title: 'Founder & Coalition Leader · Director, Keumbu Rehema Children’s Home',
  photo: '/assets/aistudio/PHOTO-2026-01-30-05-38-35_06083ec6.jpg',
  summary:
    'Bishop Robert Nyamwange is a Kenyan spiritual leader, educator, and social entrepreneur committed to transforming lives through ministry, education, and humanitarian service. A visionary founder, he brings more than 25 years of experience in humanitarian, charitable, community work, philanthropy, and social development across non-profit sectors.',
  closingNote:
    'Bishop Robert Nyamwange continues to inspire and serve his community with dedication, blending sound theological training with practical sociology and a deep heart for children and families in need of care and protection.',
  roles: [
    'Founder and Director – Keumbu Rehema Children’s Home (since 2006)',
    'Founder and Director – Emmanuel Lights School (since 2002)',
    'Co-founder and Former Chairman – Kisii County House of Bishops',
  ],
  qualifications: [
    'Bachelor of Arts in Sociology – Shobhit University, India',
    'Higher Diploma in Theology – Glomice Theological College and Seminary',
    'Certificate in Pastoral Enhancement – Kisii University',
    'Certificate in Quality Assurance, Data Collection and Analysis',
  ],
  contact: {
    phone: '+254 728 032 433',
    emails: ['pstrobertnyamwange@yahoo.com', 'keumbuchildrenshome@gmail.com'],
  },
};

export const benterBiography = {
  name: 'Benter Odhiambo Ogweso',
  title:
    'Institution Administrator & Social Worker · 17 Years Serving Children in Residential Care & Leading Reintegration Transitions',
  photo: '/assets/aistudio/image_05d634ff.png',
  summary:
    'Benter Odhiambo Ogweso is a dedicated Administrator and Social Worker who has spent the past 17 years supporting, protecting, and nurturing vulnerable children within residential care. In her dual capacity, she bridges direct child protection casework with operational management to uphold high safeguarding standards and smooth transitions toward family-based care.',
  details:
    'She manages daily care routines, facilitates psychosocial support, and ensures every child’s holistic needs are met. Her work spans individual case management, family tracing and reunification (FTR), psychosocial support, and post-placement monitoring, alongside institutional administration, staff supervision, regulatory compliance, and stakeholder coordination.',
  closingNote:
    'Committed to national Care Reform goals, she focuses on strengthening families, preparing caregivers, and transforming institutional operations so every child grows up in a safe, supportive family environment.',
  roles: [
    'Administrator & Social Worker – Home of Grace Care Centre, Kiogoro, Kisii, Kenya',
    '17 Years in Residential Child Care, Case Management & Family Tracing and Reunification (FTR)',
    'Care Reform Advocate & Post-Placement Monitoring Lead',
  ],
  qualifications: [
    'Degree in Theology',
    'Accountancy Qualification',
  ],
  contact: {
    phone: '+254 720 840 366',
    email: 'ogwesobenter@gmail.com',
  },
};

export const marySamuelBiography = {
  name: 'Mary Samuel',
  role: 'Secretary · Coalition Executive Committee',
  title:
    'Social Worker & Manager · 26 Years Serving Children in Residential Care & Reintegration',
  photo: '/assets/aistudio/image_295a499f.png',
  summary:
    'Mary Samuel is a dedicated Social Worker and Manager with 26 years of experience serving children in residential care and leading multidisciplinary teams through care reform transitions. Combining frontline social work expertise with strategic management, she oversees child safeguarding, case management quality, and operational planning to ensure every child’s best interests remain at the centre of service delivery.',
  details:
    'Her leadership covers family tracing and reunification (FTR), individual care planning, staff capacity building, budgeting, and compliance with national child protection standards, including the Children Act and Directorate of Children Services (DCS) guidelines. She is committed to advancing family- and community-based care by empowering caregivers, strengthening local referral networks, and guiding sustainable institutional transformation.',
  institutionHeading: 'Social Worker / Manager — Hope Center Kiamokama, Kisii, Kenya (2000 – Present · 26 Years)',
  highlights: [
    'Led daily operations, safeguarding compliance, and care delivery for children in residential care.',
    'Supervised and mentored social workers, caregivers, and support staff on trauma-informed care and family-based transition practices.',
    'Directed case management, family assessments, and reintegration plans, successfully transitioning children into safe family or alternative care settings.',
    'Collaborated with government child protection officers (DCS), community leaders, and partner NGOs to coordinate post-reintegration support.',
  ],
  qualifications: ['Certificate in Social Work'],
  contact: {
    phone: '+254 727 395 279',
    email: 'Samwelmary94@yahoo.com',
  },
};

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
    role: 'Founder & Chairperson',
    name: 'Bishop Robert Nyamwange',
    affiliation: 'Keumbu Rehema Children’s Home (Est. 2006)',
    photo: '/assets/aistudio/PHOTO-2026-01-30-05-38-35_06083ec6.jpg',
    bio: 'Brings over 25 years of experience in humanitarian, charitable, and community social development, alongside leadership of Emmanuel Lights School and the Kisii County House of Bishops.',
  },
  {
    id: 'secretary',
    role: 'Secretary',
    name: 'Mary Samuel',
    affiliation: 'Hope Center Kiamokama · Kisii (2000 – Present)',
    photo: '/assets/aistudio/image_295a499f.png',
    bio: 'Social Worker and Manager with 26 years serving children in residential care, safeguarding compliance, family tracing and reunification (FTR), and DCS coordination.',
  },
  {
    id: 'administrator-social-worker',
    role: 'Institution Administrator & Social Worker',
    name: 'Benter Odhiambo Ogweso',
    affiliation: 'Home of Grace Care Centre · Kiogoro, Kisii',
    photo: '/assets/aistudio/image_05d634ff.png',
    bio: '17 years serving children in residential care and leading reintegration transitions across individual case management, FTR, psychosocial support, and Care Reform operations.',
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
