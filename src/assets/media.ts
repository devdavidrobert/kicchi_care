import heroBackdrop from './images/kisii-hero.webp';
import heroBackdropSmall from './images/kisii-hero-640w.webp';
import ctaLandscape from './images/kisii-cta-landscape.webp';
import ctaLandscapeSmall from './images/kisii-cta-landscape-640w.webp';
import hillsPanorama from './images/kisii-hills-panorama.webp';
import hillsPanoramaSmall from './images/kisii-hills-panorama-640w.webp';
import pathwayHome from './images/kisii-pathway-home.webp';
import sanctuaryGrove from './images/kisii-sanctuary-grove.webp';
import sanctuaryGroveSmall from './images/kisii-sanctuary-grove-640w.webp';
import educationDesk from './images/kisii-education-desk.webp';
import educationDeskSmall from './images/kisii-education-desk-640w.webp';
import communityTable from './images/kisii-community-table.webp';
import homeCareCommunity from './images/home-care-community.webp';
import homeCareCommunitySmall from './images/home-care-community-640w.webp';
import communityMeeting from './images/community-meeting.webp';
import communityMeetingSmall from './images/community-meeting-640w.webp';
import caregiverHandsLearning from './images/caregiver-hands-learning.webp';
import caregiverHandsLearningSmall from './images/caregiver-hands-learning-640w.webp';
import socialWorkerVisit from './images/social-worker-visit.webp';
import socialWorkerVisitSmall from './images/social-worker-visit-640w.webp';
import caregiversGarden from './images/caregivers-garden.webp';
import caregiversGardenSmall from './images/caregivers-garden-640w.webp';
import familySupportWorkshop from './images/family-support-workshop.webp';
import familySupportWorkshopSmall from './images/family-support-workshop-640w.webp';

import bishopRobertPortrait from './portraits/bishop-robert-nyamwange.webp';
import benterOgwesoPortrait from './portraits/benter-ogweso.webp';
import marySamuelPortrait from './images/mary_samuel_official_1796244702847.jpg';
import richardMogendiPortrait from './images/richard_mogendi_official_1796244703014.jpg';

export const siteImages = {
  heroBackdrop,
  ctaLandscape,
  hillsPanorama,
  pathwayHome,
  sanctuaryGrove,
  educationDesk,
  communityTable,
  homeCareCommunity,
  communityMeeting,
  caregiverHandsLearning,
  socialWorkerVisit,
  caregiversGarden,
  familySupportWorkshop,
} as const;

export const responsiveSrcSets: Record<string, string> = {
  [heroBackdrop]: `${heroBackdropSmall} 640w, ${heroBackdrop} 1376w`,
  [ctaLandscape]: `${ctaLandscapeSmall} 640w, ${ctaLandscape} 1376w`,
  [hillsPanorama]: `${hillsPanoramaSmall} 640w, ${hillsPanorama} 1376w`,
  [sanctuaryGrove]: `${sanctuaryGroveSmall} 640w, ${sanctuaryGrove} 1200w`,
  [educationDesk]: `${educationDeskSmall} 640w, ${educationDesk} 1200w`,
  [homeCareCommunity]: `${homeCareCommunitySmall} 640w, ${homeCareCommunity} 1200w`,
  [communityMeeting]: `${communityMeetingSmall} 640w, ${communityMeeting} 1080w`,
  [caregiverHandsLearning]: `${caregiverHandsLearningSmall} 640w, ${caregiverHandsLearning} 1080w`,
  [socialWorkerVisit]: `${socialWorkerVisitSmall} 640w, ${socialWorkerVisit} 1080w`,
  [caregiversGarden]: `${caregiversGardenSmall} 640w, ${caregiversGarden} 1376w`,
  [familySupportWorkshop]: `${familySupportWorkshopSmall} 640w, ${familySupportWorkshop} 1080w`,
};

export const leadershipPortraits = {
  bishopRobert: bishopRobertPortrait,
  benterOgweso: benterOgwesoPortrait,
  marySamuel: marySamuelPortrait,
  richardMogendi: richardMogendiPortrait,
} as const;
