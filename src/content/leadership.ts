import { leadershipPortraits } from '../assets/media';

export interface LeadershipMember {
  id: string;
  role: string;
  name: string;
  affiliation: string;
  bio: string;
  photo?: string;
}

export const coalitionFoundingStatement = {
  eyebrow: 'Founded by Kisii County Charitable Children’s Institutions Managers',
  title: 'A coalition co-founded by Kisii County CCI Managers',
  description:
    'KICCHI CARE was founded collectively by Kisii County Charitable Children’s Institutions (CCIs) Managers—uniting institutional leaders, social workers, and caregivers as Co-Founders committed to child safeguarding, care reform, and safe family reintegration.',
};

export const founderBiography = {
  name: 'Bishop Robert Nyamwange',
  role: 'Co-Founder & Chairperson',
  title: 'Co-Founder & Chairperson · Director, Keumbu Rehema Children’s Home',
  photo: leadershipPortraits.bishopRobert,
  summary:
    'Bishop Robert Nyamwange is a Kenyan spiritual leader, educator, and social entrepreneur committed to transforming lives through ministry, education, and humanitarian service. Alongside fellow Kisii County Charitable Children’s Institutions Managers who co-founded KICCHI CARE, he brings more than 25 years of experience in humanitarian, charitable, community work, philanthropy, and social development across non-profit sectors.',
  closingNote:
    'Bishop Robert Nyamwange continues to inspire and serve his community with dedication, blending sound theological training with practical sociology and a deep heart for children and families in need of care and protection.',
  roles: [
    'Co-Founder & Chairperson – KICCHI CARE (Kisii County CCI Managers Coalition)',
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
  role: 'Co-Founder · Institution Administrator & Social Worker',
  title:
    'Co-Founder · Institution Administrator & Social Worker · 17 Years Serving Children in Residential Care & Leading Reintegration Transitions',
  photo: leadershipPortraits.benterOgweso,
  summary:
    'Benter Odhiambo Ogweso is a Co-Founder of KICCHI CARE and a dedicated Administrator and Social Worker who has spent the past 17 years supporting, protecting, and nurturing vulnerable children within residential care. In her dual capacity, she bridges direct child protection casework with operational management to uphold high safeguarding standards and smooth transitions toward family-based care.',
  details:
    'She manages daily care routines, facilitates psychosocial support, and ensures every child’s holistic needs are met. Her work spans individual case management, family tracing and reunification (FTR), psychosocial support, and post-placement monitoring, alongside institutional administration, staff supervision, regulatory compliance, and stakeholder coordination.',
  closingNote:
    'Committed to national Care Reform goals, she focuses on strengthening families, preparing caregivers, and transforming institutional operations so every child grows up in a safe, supportive family environment.',
  roles: [
    'Co-Founder – KICCHI CARE (Kisii County CCI Managers Coalition)',
    'Administrator & Social Worker – Home of Grace Care Centre, Kiogoro, Kisii, Kenya',
    '17 Years in Residential Child Care, Case Management & Family Tracing and Reunification (FTR)',
    'Care Reform Advocate & Post-Placement Monitoring Lead',
  ],
  qualifications: ['Degree in Theology', 'Accountancy Qualification'],
  contact: {
    phone: '+254 720 840 366',
    email: 'ogwesobenter@gmail.com',
  },
};

export const marySamuelBiography = {
  name: 'Mary Samuel',
  role: 'Co-Founder & Secretary',
  title:
    'Co-Founder & Secretary · Social Worker & Manager · 26 Years Serving Children in Residential Care & Reintegration',
  photo: leadershipPortraits.marySamuel,
  summary:
    'Mary Samuel is a Co-Founder of KICCHI CARE, Coalition Secretary, and a dedicated Social Worker and Manager with 26 years of experience serving children in residential care and leading multidisciplinary teams through care reform transitions. Combining frontline social work expertise with strategic management, she oversees child safeguarding, case management quality, and operational planning to ensure every child’s best interests remain at the centre of service delivery.',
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

export const richardAndHylineBiography = {
  name: 'Pastor Richard Mogendi',
  role: 'Co-Founder · Founder, Faithful Children’s Home',
  title: 'Pastor since 2002 · Founder of Faithful Children’s Home (Est. 2005)',
  institution: 'Faithful Children’s Home · Gucha Sub-County (Est. 2005)',
  photo: leadershipPortraits.richardMogendi,
  summary:
    'Richard Mogendi is the founder of Faithful Children’s Home, where he has dedicated over two decades to nurturing and supporting children since establishing the home in 2005 alongside his wife Hyline Mogendi (theologian, administrator, and social scientist). As a Co-Founder of KICCHI CARE alongside fellow Kisii County Charitable Children’s Institutions Managers, he brings compassion, practical problem-solving, and family-centred care to the coalition.',
  details:
    'Alongside his work in child care, he has served as a pastor since 2002, bringing a strong foundation of compassion, guidance, and community leadership to everything he does. Before stepping into full-time ministry and child welfare, he earned a trade certificate in motor vehicle mechanics—a practical background that reflects his hands-on, problem-solving approach to care and leadership. Above all, he is a proud father of four, a role that deeply shapes his commitment to creating a safe, loving, and supportive environment for every child.',
  roles: [
    'Co-Founder – KICCHI CARE (Kisii County CCI Managers Coalition)',
    'Founder – Faithful Children’s Home, Kisii County (Established 2005; co-led with Hyline Mogendi)',
    'Pastor – Community Ministry & Spiritual Leadership (since 2002)',
    'Proud Father of Four · Child Welfare Advocate',
  ],
  disciplines: [
    'Trade Certificate in Motor Vehicle Mechanics',
    'Pastoral Ministry & Community Guidance (since 2002)',
    'Over 20 Years in Child Care & Residential Welfare (since 2005)',
    'Co-leadership with Hyline Mogendi (Theologian, Administrator & Social Scientist)',
  ],
  contact: {
    phone: '0710 984 450',
    email: 'faithful.centre@yahoo.com',
  },
};

export const governanceOverview = {
  highestBody: 'The General Meeting',
  highestBodyDescription:
    'Convening representatives from all registered member Charitable Children’s Institutions in Kisii County, the General Meeting sets coalition policy, approves annual reports, and elects the Executive Committee.',
  executiveDescription:
    'Co-founded by Kisii County Charitable Children’s Institutions Managers, the Executive Committee oversees day-to-day coordination, safeguarding compliance, partner engagement, and financial accountability between General Meetings.',
};

export const leadershipTeam: LeadershipMember[] = [
  {
    id: 'chairperson',
    role: 'Co-Founder & Chairperson',
    name: 'Bishop Robert Nyamwange',
    affiliation: 'Keumbu Rehema Children’s Home (Est. 2006)',
    photo: leadershipPortraits.bishopRobert,
    bio: 'Co-Founder alongside fellow Kisii County CCI Managers, bringing over 25 years in humanitarian and community development, Keumbu Rehema Children’s Home, and Emmanuel Lights School.',
  },
  {
    id: 'secretary',
    role: 'Co-Founder & Secretary',
    name: 'Mary Samuel',
    affiliation: 'Hope Center Kiamokama · Kisii (Since 2000)',
    photo: leadershipPortraits.marySamuel,
    bio: 'Co-Founder and Social Worker & Manager with 26 years serving children in residential care, safeguarding compliance, family tracing and reunification (FTR), and DCS coordination.',
  },
  {
    id: 'administrator-social-worker',
    role: 'Co-Founder · Administrator & Social Worker',
    name: 'Benter Odhiambo Ogweso',
    affiliation: 'Home of Grace Care Centre · Kiogoro, Kisii',
    photo: leadershipPortraits.benterOgweso,
    bio: 'Co-Founder with 17 years serving children in residential care and leading reintegration transitions across individual case management, FTR, psychosocial support, and Care Reform operations.',
  },
  {
    id: 'faithful-children-home-leaders',
    role: 'Co-Founder · Faithful Children’s Home',
    name: 'Pastor Richard Mogendi',
    affiliation: 'Faithful Children’s Home · Gucha Sub-County (Est. 2005)',
    photo: leadershipPortraits.richardMogendi,
    bio: 'Founder of Faithful Children’s Home (est. 2005) and pastor since 2002, bringing a motor vehicle mechanics background, hands-on leadership, and over two decades caring for children alongside his wife Hyline.',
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
