export type Language = 'en' | 'sw';

export const siteConfig = {
  organizationName: 'KICCHI-CARE REFORM AND REINTEGRATION KISII',
  shortName: 'KICCHI-Care',
  tagline: 'A community-based, non-profit coalition in Kisii County',
  location: 'Kisii Central, Kisii County, Kenya',
  address: 'Kisii Town, Kisii Central Sub-County, Kisii County',
  phone: '+254 728 032 433',
  email: 'info@kicchi.org',
  secondaryEmail: 'kicchicare@gmail.com',
  safeguardingEmail: 'info@kicchi.org',
  officeHours: 'Monday – Friday, 8:00 AM – 5:00 PM EAT',
  registrationNumber: 'DSD/45/267/02/261519 (CBO · Reg. 15/10/2026)',
  registrationDetails: {
    certificateType: 'Certificate of Registration for Community Groups (CBO)',
    act: 'The Community Group Registration Act (No. 30 of 2022)',
    groupName: 'KICCHI CARE REFORM AND REINTEGRATION CBO',
    registrationNo: 'DSD/45/267/02/261519',
    serialNo: 'CBO 0028930',
    dateOfRegistration: '15/10/2026',
    issuedDate: '15/10/2026',
    officeStampDate: '16/10/2026',
    issuedBy: 'Robi Billy Chacha (For: Director of Social Development)',
    subLocation: 'Taracha',
    location: 'Taracha',
    division: 'Bosongo',
    ward: 'Kisii Central',
    subCounty: 'Kisii Central',
    constituency: 'Nyaribari Chache',
    county: 'Kisii',
  },
  childlineNumber: '116',
  donationConfig: {
    note: 'Direct M-Pesa Paybill and KCB Bank Kisii Branch transfers go straight into KICCHI-Care’s official CBO treasury account. Confirm the recipient name displays as KICCHI-CARE REFORM before completing your gift.',
    mpesaPaybill: '522522',
    mpesaAccount: '1357654036',
    mpesaTill: 'Use Paybill 522522 · Acct 1357654036',
    bankName: 'KCB Bank Kenya',
    bankBranch: 'Kisii Branch',
    accountName: 'KICCHI-CARE REFORM',
    accountNumber: '1357654036',
    currencyNote: 'Kenyan Shillings (KES) via M-Pesa Paybill 522522 or direct KCB Bank transfer.',
  },
  giftAllocations: [
    {
      title: 'Education & school continuity',
      summary: 'Exercise books, uniforms, exam registration support, and school fee referrals so children remain in class across transitions.',
      programmeLink: '/programmes',
    },
    {
      title: 'Family tracing & home visits',
      summary: 'Social-worker transport, relative mediation, and scheduled post-reintegration household follow-up across our Kisii Central office and partner sub-county DCS offices.',
      programmeLink: '/reintegration',
    },
    {
      title: 'Caregiver strengthening & training',
      summary: 'Parenting circles, livelihood mentorship, and trauma-informed workshops for birth parents, kinship guardians, and foster carers.',
      programmeLink: '/programmes',
    },
    {
      title: 'Safe temporary care essentials',
      summary: 'Nutritious meals, bedding, and primary health referrals while emergency cases await lawful family placement.',
      programmeLink: '/safeguarding',
    },
  ],
  statutoryAndCommunityPartners: [
    {
      name: 'Directorate of Children Services (DCS)',
      role: 'Statutory oversight & case placement approvals',
      abbr: 'DCS · Kisii',
    },
    {
      name: 'Kisii County Social Services',
      role: 'Community Group Registration & CBO compliance',
      abbr: 'Kisii County',
    },
    {
      name: 'Sub-County Children’s Officers',
      role: 'Joint tracing, mediation & home assessments',
      abbr: 'Sub-County Offices',
    },
    {
      name: 'Local Primary & Secondary Schools',
      role: 'Academic retention & reintegration continuity',
      abbr: 'Partner Schools',
    },
    {
      name: 'Faith & Parish Community Networks',
      role: 'Grassroots family support & foster awareness',
      abbr: 'Parish Networks',
    },
    {
      name: 'Community Health Promoters',
      role: 'Household wellness referrals & early intervention',
      abbr: 'CHP · Kisii',
    },
  ],
  donorAndReferrerFaqs: [
    {
      question: 'How does KICCHI-Care ensure financial transparency and issue official receipts?',
      answer:
        'All monetary gifts are received directly into the registered KCB Bank Kisii Branch treasury account (KICCHI-CARE REFORM, Reg. No. DSD/45/267/02/261519) governed by the Executive Committee and Annual General Meeting. Submit your M-Pesa or bank reference on the Donation page to receive a signed acknowledgement from our Treasurer.',
    },
    {
      question: 'Why do member profiles omit resident child counts or child photographs?',
      answer:
        'Article 9 of our Constitution strictly prohibits publishing resident child counts, school names, or identifiable child photographs. Protecting a child’s privacy and dignity takes precedence over fundraising optics; any community photography requires written guardian consent, child assent, and EXIF stripping.',
    },
    {
      question: 'Who can refer a vulnerable child or struggling household for support?',
      answer:
        'Teachers, pastors, chiefs, neighbours, relatives, or social workers may submit a confidential referral through our Contact page or reach a member institution directly. Every placement decision is coordinated jointly with the Sub-County Children’s Office under Kenya’s Children Act.',
    },
    {
      question: 'How do monthly supporters sustain ongoing reintegration follow-up?',
      answer:
        'Scheduled monthly giving enables social workers to plan follow-up visits six and twelve months after reunification. Record a monthly pledge in the receipt form below, and our Treasurer will provide your monthly schedule reference for M-Pesa or KCB standing orders.',
    },
  ],
  mission:
    'To support the care, protection, reform, reintegration and wellbeing of vulnerable children through community-led services, family support and partnerships.',
  vision:
    'A safe, caring and inclusive community where every child has an opportunity to grow, learn and thrive.',
  coalitionSummary:
    'KICCHI-Care is a coalition co-founded by Kisii County Children Charitable Institutions (CCIs) Managers that provide care and protection to orphaned and vulnerable children, and facilitate alternative care and the reintegration of children back into family settings.',
  coreValues: [
    {
      title: 'Child Safety',
      description: 'Every decision and action places the safety and best interests of the child first.',
    },
    {
      title: 'Dignity and Respect',
      description: 'We honour the inherent worth of every child, parent, caregiver, and community member.',
    },
    {
      title: 'Inclusion',
      description: 'Children of all backgrounds and abilities deserve belonging, learning, and community support.',
    },
    {
      title: 'Accountability',
      description: 'We steward resources transparently and remain answerable to families, regulators, and partners.',
    },
    {
      title: 'Integrity',
      description: 'We uphold Kenyan child protection laws and ethical standards across every member institution.',
    },
    {
      title: 'Compassion',
      description: 'We walk alongside families with patience, empathy, and practical encouragement.',
    },
    {
      title: 'Confidentiality',
      description: 'Children’s identities, case histories, and sensitive family records are strictly protected.',
    },
    {
      title: 'Collaboration',
      description: 'We work closely with Children’s Services, county leadership, schools, churches, and health providers.',
    },
  ],
};

export const translations: Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      programmes: string;
      volunteer: string;
      members: string;
      reintegration: string;
      getInvolved: string;
      contact: string;
      donate: string;
      reportConcern: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      headlineLead: string;
      headlineAccent: string;
      subtext: string;
      primaryCta: string;
      secondaryCta: string;
    };
    trustStrip: {
      registered: string;
      safeguarding: string;
      reporting: string;
      community: string;
    };
    sections: {
      whoWeAre: string;
      whatWeDo: string;
      ourApproach: string;
      impact: string;
      membersPreview: string;
      stories: string;
      getInvolved: string;
      partners: string;
      newsletterTitle: string;
      newsletterSubtitle: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      programmes: 'What We Do',
      volunteer: 'Volunteer',
      members: 'Our Members',
      reintegration: 'Reintegration',
      getInvolved: 'Get Involved',
      contact: 'Contact',
      donate: 'Donate',
      reportConcern: 'Report a concern',
    },
    hero: {
      eyebrow: 'Kisii Central · Kisii County, Kenya',
      headline: 'Every child belongs in a family.',
      headlineLead: 'Every child belongs in a',
      headlineAccent: 'family.',
      subtext:
        'A coalition of registered Kisii County Children Charitable Institutions working together to care for children in need of care and protection, strengthen families, and support safe reintegration.',
      primaryCta: 'Donate',
      secondaryCta: 'Learn how we work',
    },
    trustStrip: {
      registered: 'Registered institutions',
      safeguarding: 'Child-safeguarding policy',
      reporting: 'Transparent reporting',
      community: 'Community-led coalition',
    },
    sections: {
      whoWeAre: 'Who we are',
      whatWeDo: 'What we do',
      ourApproach: 'Our approach to care and reintegration',
      impact: 'Coalition reach across Kisii County',
      membersPreview: 'Member institutions',
      stories: 'Voices from community care',
      getInvolved: 'Stand with children and families in Kisii',
      partners: 'Working alongside community and statutory partners',
      newsletterTitle: 'Stay informed about family-centred care in Kisii',
      newsletterSubtitle:
        'Receive coalition updates, training notices, and annual transparency reports. No spam, and you can unsubscribe at any time.',
    },
  },
  sw: {
    nav: {
      home: 'Mwanzo',
      about: 'Kuhusu Sisi',
      programmes: 'Tunachofanya',
      volunteer: 'Jitolee',
      members: 'Wanachama',
      reintegration: 'Urejeshaji Jamii',
      getInvolved: 'Shiriki Nasi',
      contact: 'Wasiliana',
      donate: 'Changia',
      reportConcern: 'Ripoti tatizo',
    },
    hero: {
      eyebrow: 'Kisii ya Kati · Kaunti ya Kisii, Kenya',
      headline: 'Kila mtoto anastahili familia salama.',
      headlineLead: 'Kila mtoto anastahili',
      headlineAccent: 'familia salama.',
      subtext:
        'Muungano wa taasisi zilizosajiliwa za malezi ya watoto katika Kaunti ya Kisii zinazoshirikiana kulinda watoto, kuimarisha familia, na kuwezesha urejeshaji salama katika jamii.',
      primaryCta: 'Changia Sasa',
      secondaryCta: 'Jifunze tunavyofanya kazi',
    },
    trustStrip: {
      registered: 'Taasisi zilizosajiliwa',
      safeguarding: 'Sera ya ulinzi wa mtoto',
      reporting: 'Uwazi wa taarifa',
      community: 'Muungano wa kijamii',
    },
    sections: {
      whoWeAre: 'Sisi ni nani',
      whatWeDo: 'Huduma zetu kuu',
      ourApproach: 'Hatua zetu za malezi na urejeshaji',
      impact: 'Kazi yetu katika Kaunti ya Kisii',
      membersPreview: 'Taasisi wanachama',
      stories: 'Simulizi za malezi na matumaini',
      getInvolved: 'Saidia watoto na familia katika Kaunti ya Kisii',
      partners: 'Tunashirikiana na wadau wa serikali na jamii',
      newsletterTitle: 'Pata taarifa za kazi ya KICCHI-Care',
      newsletterSubtitle:
        'Pokea habari za muungano, mafunzo ya ulinzi wa mtoto, na ripoti za kila mwaka. (Tafsiri ya Kiswahili itaongezwa kikamilifu kabla ya uzinduzi).',
    },
  },
};
