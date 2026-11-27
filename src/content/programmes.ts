export interface ProgrammeItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  howToGetHelp: string;
  howToSupport: string;
  iconName: 'Compass' | 'HeartHandshake' | 'GraduationCap' | 'Sparkles' | 'ClipboardCheck' | 'ShieldCheck' | 'Handshake';
}

export const programmes: ProgrammeItem[] = [
  {
    id: 'outreach-referral',
    number: '01',
    title: 'Community outreach, identification and referral',
    shortDescription:
      'Working with local leaders, schools, and community health volunteers to identify children in need of care and protection early.',
    fullDescription:
      'Member institutions collaborate with chiefs, Nyumba Kumi elders, teachers, and parish leaders across Kisii County to identify children experiencing neglect, bereavement, or risk of separation—ensuring timely referrals to statutory Children’s Services.',
    howToGetHelp:
      'If you know a child or household in crisis, contact our referral desk or submit a confidential concern via our Report a Concern page.',
    howToSupport:
      'Partner with us to host community child-protection sensitisation dialogues in your ward or congregation.',
    iconName: 'Compass',
  },
  {
    id: 'family-assessment',
    number: '02',
    title: 'Family assessment, counselling, mediation and caregiver support',
    shortDescription:
      'Strengthening kinship networks and preparing households through qualified and authorised practitioners.',
    fullDescription:
      'Through qualified social workers and authorised partners, families receive structured home assessments, family mediation, trauma-informed counselling, and practical caregiver guidance before and during reunification.',
    howToGetHelp:
      'Families seeking mediation or caregiver support can reach out through any registered member institution or the Kisii Central coalition office.',
    howToSupport:
      'Qualified counsellors and social work volunteers can apply to offer pro bono or mentored support sessions.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'education-health',
    number: '03',
    title: 'Educational assistance and referrals for health, nutrition and psychosocial services',
    shortDescription:
      'Keeping children enrolled in school and connected to healthcare, nutrition, and emotional support.',
    fullDescription:
      'Children in temporary residential care or transitioning back into family settings receive school uniform and learning-material assistance alongside coordinated referrals to local clinics, nutrition programmes, and psychosocial specialists.',
    howToGetHelp:
      'Caregivers supporting reintegrated children may request educational bursary linkage and clinic referral guidance through their assigned case worker.',
    howToSupport:
      'Sponsor school supplies, textbooks, or medical referral funds through verified coalition giving channels.',
    iconName: 'GraduationCap',
  },
  {
    id: 'mentorship-lifeskills',
    number: '04',
    title: 'Mentorship, life-skills sessions, recreation and community sensitisation',
    shortDescription:
      'Age-appropriate life skills, safe play, peer mentorship, and community dialogue on children’s rights.',
    fullDescription:
      'Structured holiday and weekend workshops help young people build confidence, personal safety awareness, financial literacy, and vocational readiness while engaging wider communities in welcoming reintegrated children without stigma.',
    howToGetHelp:
      'Local schools and youth groups in Kisii can request coalition participation in child-rights and life-skills sessions.',
    howToSupport:
      'Trained mentors, educators, and sports coaches can volunteer after completing safeguarding vetting.',
    iconName: 'Sparkles',
  },
  {
    id: 'reintegration-monitoring',
    number: '05',
    title: 'Reintegration follow-up and monitoring',
    shortDescription:
      'Scheduled home visits, school check-ins, and household stability tracking after a child returns to family care.',
    fullDescription:
      'Reintegration does not end on reunification day. Case workers conduct planned post-placement visits, track school attendance and wellbeing, and coordinate household livelihood referrals so placements remain safe and lasting.',
    howToGetHelp:
      'Kinship and foster families experiencing new financial or parenting pressures can request an interim support review at any time.',
    howToSupport:
      'Support transport and field-visit stipends that enable social workers to reach rural wards across Kisii County.',
    iconName: 'ClipboardCheck',
  },
  {
    id: 'training-safeguarding',
    number: '06',
    title: 'Training for volunteers and members on child protection, confidentiality and safe conduct',
    shortDescription:
      'Shared coalition standards ensuring every staff member and volunteer upholds Article 9 safeguarding.',
    fullDescription:
      'Kicchi-Care runs mandatory induction and refresher workshops for institution staff, board members, and volunteers covering Kenya’s Children Act, zero-tolerance safeguarding, confidentiality, and safe conduct.',
    howToGetHelp:
      'Registered CCIs in Kisii County seeking staff safeguarding orientation can join the quarterly coalition training calendar.',
    howToSupport:
      'Legal, child-protection, and HR specialists can contribute training materials or facilitate workshops.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'resource-mobilisation',
    number: '07',
    title: 'Resource mobilisation and partnerships',
    shortDescription:
      'Transparent, lawful fundraising and multi-sector coordination to sustain care reform in Kisii.',
    fullDescription:
      'By coordinating as a coalition rather than in isolation, Kicchi-Care pools expertise, reduces duplication, engages grant-makers responsibly, and channels community generosity directly to verified family and child programmes.',
    howToGetHelp:
      'Organisations wishing to co-design a Kisii County child welfare initiative can contact the Executive Committee.',
    howToSupport:
      'Make a one-off or monthly donation, or initiate an institutional partnership with your church, school, or business.',
    iconName: 'Handshake',
  },
];
