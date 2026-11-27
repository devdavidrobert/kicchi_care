export type Language = 'en' | 'sw';

export const siteConfig = {
  organizationName: 'KICCHI-CARE REFORM AND REINTEGRATION KISII',
  shortName: 'Kicchi-Care',
  tagline: 'A community-based, non-profit coalition in Kisii County',
  location: 'Kisii Central, Kisii County, Kenya',
  address: '[ADD PHYSICAL OFFICE ADDRESS, KISII CENTRAL, KISII COUNTY]',
  postalAddress: '[ADD P.O. BOX, KISII]',
  phone: '[ADD PHONE]',
  email: '[ADD EMAIL]',
  safeguardingEmail: '[ADD SAFEGUARDING EMAIL]',
  officeHours: 'Monday – Friday, 8:00 AM – 5:00 PM EAT',
  registrationNumber: '[ADD COALITION REGISTRATION NUMBER]',
  childlineNumber: '116', // Verify Childline Kenya number before launch
  childlineVerificationNote: 'Verify emergency and Childline Kenya 116 details before launch.',
  socialLinks: {
    facebook: '[ADD FACEBOOK URL]',
    x: '[ADD X URL]',
    instagram: '[ADD INSTAGRAM URL]',
    youtube: '[ADD YOUTUBE URL]',
  },
  donationConfig: {
    note: 'Confirm payment details before launch.',
    mpesaPaybill: '[ADD MPESA PAYBILL]',
    mpesaAccount: '[ADD MPESA ACCOUNT NAME]',
    mpesaTill: '[ADD MPESA TILL NUMBER]',
    bankName: '[ADD BANK NAME]',
    bankBranch: '[ADD BANK BRANCH, KISII]',
    accountName: 'Kicchi-Care Reform and Reintegration Kisii [CONFIRM]',
    accountNumber: '[ADD BANK ACCOUNT NUMBER]',
    swiftCode: '[ADD SWIFT CODE]',
    currencyNote: 'Kenyan Shillings (KES) and international bank transfers accepted once verified.',
  },
  mission:
    'To support the care, protection, reform, reintegration and wellbeing of vulnerable children through community-led services, family support and partnerships.',
  vision:
    'A safe, caring and inclusive community where every child has an opportunity to grow, learn and thrive.',
  coalitionSummary:
    'Kicchi-Care is a coalition of registered Kisii County Children Charitable Institutions (CCIs) that provide care and protection to orphaned and vulnerable children, and facilitate alternative care and the reintegration of children back into family settings.',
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
  partners: [
    { name: 'Department of Children’s Services', role: 'Statutory oversight & case guidance (Placeholder)' },
    { name: 'Kisii County Government', role: 'County social protection & coordination (Placeholder)' },
    { name: 'Local Faith Communities', role: 'Family accompaniment & community awareness (Placeholder)' },
    { name: 'Kisii Area Schools', role: 'Inclusive learning & retention support (Placeholder)' },
    { name: 'County Health Facilities', role: 'Medical & psychosocial referrals (Placeholder)' },
  ],
};

export const translations: Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      programmes: string;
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
      members: 'Our Members',
      reintegration: 'Reintegration',
      getInvolved: 'Get Involved',
      contact: 'Contact',
      donate: 'Donate',
      reportConcern: 'Report a concern',
    },
    hero: {
      eyebrow: 'Kisii Central · Kisii County, Kenya',
      headline: 'Every child deserves a safe place to belong.',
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
      members: 'Wanachama',
      reintegration: 'Urejeshaji Jamii',
      getInvolved: 'Shiriki Nasi',
      contact: 'Wasiliana',
      donate: 'Changia',
      reportConcern: 'Ripoti tatizo',
    },
    hero: {
      eyebrow: 'Kisii ya Kati · Kaunti ya Kisii, Kenya',
      headline: 'Kila mtoto anastahili mahali salama pa kuishi na kukua.',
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
      newsletterTitle: 'Pata taarifa za kazi ya Kicchi-Care',
      newsletterSubtitle:
        'Pokea habari za muungano, mafunzo ya ulinzi wa mtoto, na ripoti za kila mwaka. (Tafsiri ya Kiswahili itaongezwa kikamilifu kabla ya uzinduzi).',
    },
  },
};
