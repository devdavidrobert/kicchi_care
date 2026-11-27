export interface ResourceDocument {
  id: string;
  title: string;
  category: 'Governance' | 'Accountability' | 'Safeguarding' | 'Volunteering';
  format: string;
  updatedLabel: string;
  description: string;
  summaryText: string;
  isPlaceholder: boolean;
}

export const resourceDocuments: ResourceDocument[] = [
  {
    id: 'constitution-summary',
    title: 'Kicchi-Care Constitution (Summary & Governance Framework)',
    category: 'Governance',
    format: 'TXT / Printable Summary (Replace with signed PDF)',
    updatedLabel: 'Draft placeholder · Confirm final PDF before launch',
    description:
      'Sets out the coalition’s vision, mission, constitutional objectives, General Meeting authority, Executive Committee roles, and Article 9 safeguarding mandate.',
    summaryText: [
      'KICCHI-CARE REFORM AND REINTEGRATION KISII',
      'CONSTITUTION SUMMARY (PLACEHOLDER — REPLACE WITH SIGNED CONSTITUTION PDF)',
      '',
      '1. Name & Location: Kicchi-Care Reform and Reintegration Kisii, based in Kisii Central, Kisii County, Kenya.',
      '2. Vision: A safe, caring and inclusive community where every child has an opportunity to grow, learn and thrive.',
      '3. Mission: To support the care, protection, reform, reintegration and wellbeing of vulnerable children through community-led services, family support and partnerships.',
      '4. Governance: The General Meeting is the highest governing body. Day-to-day oversight is entrusted to the elected Executive Committee (Chairperson, Vice-Chairperson, Secretary, Assistant Secretary, Treasurer, Committee Members).',
      '5. Article 9 Safeguarding: Best interests of the child guide all activities; zero tolerance for abuse, exploitation, discrimination, or improper discipline; mandatory vetting and prompt referral to authorities.',
    ].join('\n'),
    isPlaceholder: true,
  },
  {
    id: 'annual-activity-financial-report',
    title: 'Annual Activity & Financial Transparency Summary',
    category: 'Accountability',
    format: 'TXT Summary (Replace with audited PDF)',
    updatedLabel: 'Placeholder template · Add audited annual figures',
    description:
      'Template summary of coalition activities, reintegration milestones, lawful resource mobilisation, and audited expenditure.',
    summaryText: [
      'KICCHI-CARE REFORM AND REINTEGRATION KISII',
      'ANNUAL ACTIVITY & FINANCIAL SUMMARY (PLACEHOLDER)',
      '',
      'Please replace this document with the verified, audited annual report approved at the General Meeting prior to public launch.',
      'Sections to include:',
      '- Coalition membership review (registered CCIs only, excluding identifying child data)',
      '- Community outreach & caregiver training workshops',
      '- Reintegration & alternative care milestones verified with Children’s Services',
      '- Audited income & expenditure statement',
    ].join('\n'),
    isPlaceholder: true,
  },
  {
    id: 'child-safeguarding-policy',
    title: 'Child Safeguarding & Media Consent Policy (Article 9)',
    category: 'Safeguarding',
    format: 'TXT Policy Brief (Replace with signed PDF)',
    updatedLabel: 'Policy summary · Review with safeguarding lead',
    description:
      'Core standards for child safety, confidentiality, photo and interview consent/assent, visitor rules, and urgent concern reporting.',
    summaryText: [
      'KICCHI-CARE CHILD SAFEGUARDING POLICY SUMMARY (PLACEHOLDER)',
      '',
      '- Best interests of the child guide every decision.',
      '- Zero tolerance for physical, emotional, or sexual abuse, neglect, exploitation, discrimination, or improper discipline.',
      '- Prompt referral of any concern to statutory child protection or emergency authorities (Childline Kenya 116 — verify before launch).',
      '- Strict prohibition on publishing identifiable photos, full names, schools, or case details without documented consent and assent.',
      '- Mandatory vetting, orientation, and signed Code of Conduct for all staff and volunteers.',
    ].join('\n'),
    isPlaceholder: true,
  },
  {
    id: 'volunteer-code-of-conduct',
    title: 'Volunteer & Visitor Code of Conduct',
    category: 'Volunteering',
    format: 'TXT Checklist (Replace with signed PDF)',
    updatedLabel: 'Induction guide · Confirm before onboarding',
    description:
      'Expected behaviour, confidentiality commitments, boundary rules, and vetting steps for anyone engaging with member institutions.',
    summaryText: [
      'KICCHI-CARE VOLUNTEER & VISITOR CODE OF CONDUCT (PLACEHOLDER)',
      '',
      '1. Complete vetting, reference checks, and safeguarding orientation before any direct programme involvement.',
      '2. Never take photographs or videos of children without documented consent and safeguarding approval.',
      '3. Maintain strict confidentiality regarding children and families.',
      '4. Never be alone one-on-one in an unobserved setting with a child.',
      '5. Report any safeguarding concern immediately through the designated Safeguarding Lead or Children’s Services.',
    ].join('\n'),
    isPlaceholder: true,
  },
];
