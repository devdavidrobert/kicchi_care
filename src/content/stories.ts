export interface StoryItem {
  id: string;
  label: string;
  anonymisedRegion: string;
  quote: string;
  outcome: string;
  placeholderNotice: string;
}

/**
 * IMAGERY & STORY SAFEGUARDING RULE:
 * Never display children's full names, schools, or case details anywhere.
 * All stories below are anonymised placeholders and MUST be replaced with
 * documented, consent-based content reviewed by the safeguarding lead before launch.
 */
export const anonymisedStories: StoryItem[] = [
  {
    id: 'story-1',
    label: 'Kinship Caregiver Perspective (Anonymised)',
    anonymisedRegion: 'Nyaribari Chache Sub-County',
    quote:
      '“When the social worker walked with our extended family step by step, we realised we could welcome our niece home safely without feeling alone. Having school support and monthly check-ins made all the difference.”',
    outcome: 'Supported family reunification with ongoing caregiver follow-up',
    placeholderNotice: 'Sample placeholder — replace with consented content',
  },
  {
    id: 'story-2',
    label: 'School & Community Partner Perspective (Anonymised)',
    anonymisedRegion: 'Kisii Central',
    quote:
      '“Before the coalition coordinated our local referrals, teachers often did not know where to turn when a pupil faced sudden hardship at home. Today we have a trusted, confidential pathway that puts the child first.”',
    outcome: 'Early community referral and uninterrupted school attendance',
    placeholderNotice: 'Sample placeholder — replace with consented content',
  },
  {
    id: 'story-3',
    label: 'Adolescent Transition Mentor Perspective (Anonymised)',
    anonymisedRegion: 'South Mugirango',
    quote:
      '“Preparing older youth for independent living takes patience—listening to their goals, connecting them to practical trades, and keeping caring adults in their corner long after they leave temporary care.”',
    outcome: 'Mentorship and supported transition into vocational training',
    placeholderNotice: 'Sample placeholder — replace with consented content',
  },
];
