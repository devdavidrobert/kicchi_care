import { siteImages } from '../assets/media';

/**
 * NOTE: In accordance with child safeguarding standards, do NOT publish the number
 * of children in residence per institution or any identifying child data.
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
  image: string;
  imageAlt: string;
}

export const memberInstitutions: Institution[] = [
  {
    slug: 'keumbu-rehema-childrens-home',
    name: 'Keumbu Rehema Children’s Home',
    subCounty: 'Nyaribari Chache',
    ward: 'Keumbu / Kisii Central',
    registrationStatus: 'Registered',
    registrationNumber: 'Registered Member CCI',
    ageGroups: ['Early Years (0–5)', 'Primary (6–13)', 'Adolescents (14–17)'],
    services: [
      'Temporary Care & Protection',
      'Family Tracing & Reunification',
      'Educational Support',
      'Reintegration Follow-up',
    ],
    summary:
      'Founded in 2006 by Bishop Robert Nyamwange, providing protective care, educational continuity, and family reintegration support in Kisii County.',
    about:
      'Established in 2006 and directed by Bishop Robert Nyamwange, Keumbu Rehema Children’s Home works closely with Emmanuel Lights School, local communities, and statutory Children’s Services to care for vulnerable children and facilitate safe family reintegration.',
    referralInstructions:
      'Referrals are coordinated through the Sub-County Children’s Office or the coalition office. Visits and photography require prior written safeguarding clearance.',
    contactPhone: '+254 728 032 433',
    contactEmail: 'keumbuchildrenshome@gmail.com',
    image: siteImages.caregiverHandsLearning,
    imageAlt: 'Caregiver hands guiding learning materials and wooden blocks on a sunlit study desk',
  },
  {
    slug: 'home-of-grace-care-centre',
    name: 'Home of Grace Care Centre',
    subCounty: 'Nyaribari Chache',
    ward: 'Kiogoro',
    registrationStatus: 'Registered',
    registrationNumber: 'Registered Member CCI',
    ageGroups: ['Early Years (0–5)', 'Primary (6–13)', 'Adolescents (14–17)'],
    services: [
      'Temporary Care & Protection',
      'Family Tracing & Reunification',
      'Psychosocial Counselling',
      'Caregiver Strengthening',
      'Reintegration Follow-up',
    ],
    summary:
      'Located in Kiogoro, Kisii County, bridging child protection casework, psychosocial support, and sustainable family reintegration transitions.',
    about:
      'Home of Grace Care Centre in Kiogoro, Kisii County provides structured residential care, daily routines, and psychosocial support while advancing national Care Reform goals through individual case management, family tracing and reunification (FTR), caregiver preparation, and post-placement monitoring led by Institution Administrator & Social Worker Benter Odhiambo Ogweso.',
    referralInstructions:
      'Referrals and inquiries are coordinated through Institution Administrator & Social Worker Benter Odhiambo Ogweso or statutory Children’s Services. Visits require prior safeguarding clearance.',
    contactPhone: '+254 720 840 366',
    contactEmail: 'ogwesobenter@gmail.com',
    image: siteImages.socialWorkerVisit,
    imageAlt: 'Social worker walking along a green garden path toward a welcoming family homestead in Kisii County',
  },
  {
    slug: 'hope-center-kiamokama',
    name: 'Hope Center Kiamokama',
    subCounty: 'Nyaribari Masaba',
    ward: 'Kiamokama',
    registrationStatus: 'Registered',
    registrationNumber: 'Registered Member CCI',
    ageGroups: ['Early Years (0–5)', 'Primary (6–13)', 'Adolescents (14–17)'],
    services: [
      'Temporary Care & Protection',
      'Family Tracing & Reunification',
      'Psychosocial Counselling',
      'Caregiver Strengthening',
      'Reintegration Follow-up',
    ],
    summary:
      'Serving children in Kiamokama, Kisii County since 2000 through trauma-informed care, case management, and DCS-coordinated family reintegration.',
    about:
      'Managed by Social Worker and Coalition Secretary Mary Samuel since 2000, Hope Center Kiamokama delivers daily protective care, trauma-informed mentorship for caregivers, family tracing and reunification (FTR), and post-reintegration follow-up in collaboration with Directorate of Children Services officers and community leaders.',
    referralInstructions:
      'Referrals and post-reintegration coordination are handled with Directorate of Children Services (DCS) officers and Manager Mary Samuel. Visits require prior safeguarding approval.',
    contactPhone: '+254 727 395 279',
    contactEmail: 'Samwelmary94@yahoo.com',
    image: siteImages.communityMeeting,
    imageAlt: 'Social workers and community elders reviewing child protection plans in Kisii County',
  },
  {
    slug: 'faithful-children-home',
    name: 'Faithful Children’s Home',
    subCounty: 'Kisii County',
    ward: 'Kisii County',
    registrationStatus: 'Registered',
    registrationNumber: 'Registered Member CCI',
    ageGroups: ['Early Years (0–5)', 'Primary (6–13)', 'Adolescents (14–17)'],
    services: [
      'Temporary Care & Protection',
      'Family Tracing & Reunification',
      'Psychosocial Counselling',
      'Caregiver Strengthening',
      'Reintegration Follow-up',
    ],
    summary:
      'Founded in 2005 by Pastor Richard Mogendi and led alongside his wife Hyline, dedicating over two decades to nurturing and supporting children in Kisii County.',
    about:
      'Established in 2005 by Pastor Richard Mogendi (serving in pastoral ministry since 2002) and co-led with his wife Hyline Mogendi (theologian, administrator, and social scientist), Faithful Children’s Home is one of the co-founding institutions of KICCHI-Care established by Kisii County Charitable Children’s Institutions Managers to provide safe, loving residential care and family reintegration support.',
    referralInstructions:
      'Referrals and safeguarding inquiries are coordinated through Faithful Children Home leadership, the Sub-County Children’s Office, or the coalition office. Visits require prior safeguarding approval.',
    contactPhone: '+254 728 032 433',
    contactEmail: 'info@kicchi.org',
    image: siteImages.familySupportWorkshop,
    imageAlt: 'Community caregivers and parents gathered in a shaded courtyard workshop in Kisii County',
  },
];

export const allSubCounties = Array.from(new Set(memberInstitutions.map((m) => m.subCounty))).sort();
export const allServices = Array.from(new Set(memberInstitutions.flatMap((m) => m.services))).sort();
export const allAgeGroups = Array.from(new Set(memberInstitutions.flatMap((m) => m.ageGroups)));
