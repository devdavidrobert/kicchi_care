import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Heart,
  Users,
  Scale,
  Award,
  HandHeart,
  Lock,
  Handshake,
  MapPin,
  GraduationCap,
  Briefcase,
  Phone,
  Mail,
  FileBadge2,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import { siteConfig } from '../content/siteConfig';
import {
  benterBiography,
  coalitionFoundingStatement,
  constitutionalObjectives,
  founderBiography,
  governanceOverview,
  leadershipTeam,
  marySamuelBiography,
  richardAndHylineBiography,
} from '../content/leadership';
import { siteImages } from '../assets/media';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { TeamCard } from '../components/TeamCard';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';
import { KisiiCountyMapSvg } from '../components/illustrations/EditorialIllustrations';

const valueIcons = [ShieldCheck, Heart, Users, Scale, Award, HandHeart, Lock, Handshake];

interface BiographyBlockProps {
  name: string;
  role: string;
  subtitle: string;
  photo: string;
  eyebrow: string;
  headingTitle: string;
  summary: string;
  extraParagraphs?: string[];
  rolesHeading: string;
  roles: string[];
  qualificationsHeading: string;
  qualifications: string[];
  contact?: {
    heading: string;
    description: string;
    phone: string;
    emails: string[];
  };
  withTopDivider?: boolean;
}

function BiographyBlock({
  name,
  role,
  subtitle,
  photo,
  eyebrow,
  headingTitle,
  summary,
  extraParagraphs = [],
  rolesHeading,
  roles,
  qualificationsHeading,
  qualifications,
  contact,
  withTopDivider = false,
}: BiographyBlockProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`${
        withTopDivider ? 'mt-10 md:mt-16 pt-10 md:pt-14 border-t border-brand-900/10 ' : ''
      }grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8 lg:gap-12 items-start`}
    >
      <div className="lg:col-span-4 space-y-6">
        <Card className="bg-cream p-5 md:p-6">
          <div className="flex flex-row lg:flex-col items-start gap-4 md:gap-5">
            <div className="w-20 sm:w-28 md:w-40 aspect-[4/5] rounded-xl md:rounded-2xl overflow-hidden border border-brand-900/15 bg-sand-100 shrink-0 shadow-sm">
              <img
                src={photo}
                alt={`${name} portrait`}
                width={480}
                height={600}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clay-600 mb-1">
                {role}
              </p>
              <h2 className="text-lg sm:text-xl md:text-2xl font-medium text-ink-900 leading-snug">
                {name}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-ink-700 leading-relaxed">{subtitle}</p>
            </div>
          </div>

          {contact && (
            <div
              className={`${
                expanded ? 'block' : 'hidden md:block'
              } mt-5 md:mt-6 pt-4 md:pt-5 border-t border-brand-900/10 space-y-2.5 text-sm text-ink-700`}
            >
              <p className="text-sm font-semibold text-ink-900">{contact.heading}</p>
              <p className="text-sm text-ink-600 leading-relaxed">{contact.description}</p>
              <div className="pt-1 space-y-2">
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline underline-offset-4"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{contact.phone}</span>
                </a>
                {contact.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline underline-offset-4 break-all"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{email}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>

      <div className="lg:col-span-8 space-y-5 md:space-y-8">
        <div>
          <div className="hidden md:block">
            <SectionHeading eyebrow={eyebrow} title={headingTitle} />
          </div>
          <p
            className={`md:mt-5 text-sm sm:text-base md:text-lg text-ink-700 leading-relaxed ${
              expanded ? '' : 'line-clamp-3 md:line-clamp-none'
            }`}
          >
            {summary}
          </p>
          {extraParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className={`${
                expanded ? 'block' : 'hidden md:block'
              } mt-4 text-sm sm:text-base text-ink-700 leading-relaxed`}
            >
              {paragraph}
            </p>
          ))}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="md:hidden mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-4 cursor-pointer min-h-[36px]"
          >
            <span>{expanded ? 'Show less' : 'Read full bio'}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className={`${expanded ? 'grid' : 'hidden md:grid'} grid-cols-1 md:grid-cols-2 gap-6`}>
          <Card className="p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-sand-100 text-brand-700 flex items-center justify-center shrink-0">
                <Briefcase className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-medium text-ink-900">{rolesHeading}</h3>
            </div>
            <ul className="space-y-3 text-sm text-ink-700 leading-relaxed">
              {roles.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-sand-100 text-brand-700 flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-medium text-ink-900">{qualificationsHeading}</h3>
            </div>
            <ul className="space-y-3 text-sm text-ink-700 leading-relaxed">
              {qualifications.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-clay-600 mt-2 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function AboutPage() {
  usePageMeta(
    'About KICCHI CARE',
    'Learn about KICCHI CARE Reform and Reintegration CBO: our coalition story, vision, mission, core values, governance, and constitutional objectives.'
  );
  const [showAllObjectives, setShowAllObjectives] = useState(false);

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-12 pb-12 md:py-24">
        <PageBackdrop src={siteImages.communityMeeting} withShader shaderKey="about-radiance" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
              {siteConfig.organizationName}
            </p>
            <h1 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium text-ink-900 leading-[1.08]">
              A united coalition for children and <em className="italic font-normal text-brand-700">families</em> in Kisii County
            </h1>
            <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed">
              {siteConfig.coalitionSummary}
            </p>
            <p className="mt-3 text-base text-ink-700 leading-relaxed">
              We are a community-based, non-profit initiative located in Kisii Town, Kisii County, working collaboratively so every vulnerable child experiences protection, dignity, and the opportunity to belong in a safe family environment.
            </p>
          </div>
        </div>
      </section>

      {/* Co-Founders & Coalition Leadership Biographies */}
      <section className="bg-white py-12 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10 md:mb-14 rounded-2xl bg-sand-100 border border-brand-900/10 p-6 md:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-2">
                {coalitionFoundingStatement.eyebrow}
              </p>
              <h2 className="text-2xl md:text-3xl font-medium text-ink-900 leading-snug">
                {coalitionFoundingStatement.title}
              </h2>
              <p className="mt-3 text-base text-ink-700 leading-relaxed">
                {coalitionFoundingStatement.description}
              </p>
            </div>

            <div className="shrink-0 rounded-xl bg-white border border-brand-900/10 p-5 lg:max-w-xs space-y-2.5">
              <div className="flex items-center gap-2">
                <FileBadge2 className="w-5 h-5 text-brand-700 shrink-0" aria-hidden="true" />
                <p className="text-sm font-semibold text-ink-900">
                  CBO Reg. {siteConfig.registrationDetails.registrationNo}
                </p>
              </div>
              <p className="text-sm text-ink-600 leading-snug">
                Registered under {siteConfig.registrationDetails.act}.
              </p>
              <Link
                to="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900 hover:underline underline-offset-4"
              >
                <span>View official registration &amp; Constitution</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <BiographyBlock
            name={founderBiography.name}
            role={founderBiography.role}
            subtitle={founderBiography.title}
            photo={founderBiography.photo}
            eyebrow="Co-Founder biography · 25+ years of service"
            headingTitle="Leadership rooted in ministry, sociology, and child welfare"
            summary={founderBiography.summary}
            extraParagraphs={[founderBiography.closingNote]}
            rolesHeading="Organizations & Leadership"
            roles={founderBiography.roles}
            qualificationsHeading="Educational Qualifications"
            qualifications={founderBiography.qualifications}
            contact={{
              heading: 'Connect with Bishop Robert',
              description:
                'Interested in learning more about Bishop Robert’s work or connecting with KICCHI CARE Reform and Reintegration CBO?',
              phone: founderBiography.contact.phone,
              emails: founderBiography.contact.emails,
            }}
          />

          <BiographyBlock
            withTopDivider
            name={benterBiography.name}
            role={benterBiography.role}
            subtitle="Home of Grace Care Centre · Kiogoro, Kisii"
            photo={benterBiography.photo}
            eyebrow="Care reform & case management · 17 years of service"
            headingTitle={benterBiography.title}
            summary={benterBiography.summary}
            extraParagraphs={[benterBiography.details, benterBiography.closingNote]}
            rolesHeading="Roles & Practice"
            roles={benterBiography.roles}
            qualificationsHeading="Education Background"
            qualifications={benterBiography.qualifications}
            contact={{
              heading: 'Connect with Benter',
              description:
                'Interested in learning more about Benter’s work or connecting with KICCHI CARE Reform and Reintegration CBO?',
              phone: benterBiography.contact.phone,
              emails: [benterBiography.contact.email],
            }}
          />

          <BiographyBlock
            withTopDivider
            name={marySamuelBiography.name}
            role={marySamuelBiography.role}
            subtitle="Hope Center Kiamokama · Kisii, Kenya"
            photo={marySamuelBiography.photo}
            eyebrow="Coalition Secretary · 26 years of service"
            headingTitle={marySamuelBiography.title}
            summary={marySamuelBiography.summary}
            extraParagraphs={[marySamuelBiography.details]}
            rolesHeading={marySamuelBiography.institutionHeading}
            roles={marySamuelBiography.highlights}
            qualificationsHeading="Education Qualification"
            qualifications={marySamuelBiography.qualifications}
            contact={{
              heading: 'Connect with Mary Samuel',
              description:
                'Interested in learning more about Mary’s work or connecting with KICCHI CARE Reform and Reintegration CBO?',
              phone: marySamuelBiography.contact.phone,
              emails: [marySamuelBiography.contact.email],
            }}
          />

          <BiographyBlock
            withTopDivider
            name={richardAndHylineBiography.name}
            role={richardAndHylineBiography.role}
            subtitle={richardAndHylineBiography.institution}
            photo={richardAndHylineBiography.photo}
            eyebrow="Co-Founder · Faithful Children’s Home (Est. 2005)"
            headingTitle={richardAndHylineBiography.title}
            summary={richardAndHylineBiography.summary}
            extraParagraphs={[richardAndHylineBiography.details]}
            rolesHeading="Coalition & Home Leadership"
            roles={richardAndHylineBiography.roles}
            qualificationsHeading="Background & Qualifications"
            qualifications={richardAndHylineBiography.disciplines}
            contact={{
              heading: 'Connect with Richard Mogendi',
              description:
                'Contact Richard Mogendi at Faithful Children’s Home in Gucha Sub-County.',
              phone: richardAndHylineBiography.contact.phone,
              emails: [richardAndHylineBiography.contact.email],
            }}
          />
        </div>
      </section>

      {/* Vision, Mission, Core Values */}
      <section className="bg-sand-100 py-12 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 md:pb-14 mb-10 md:mb-14 border-b border-brand-900/15 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
                Our Vision
              </p>
              <blockquote className="font-[var(--font-display)] italic text-[clamp(1.5rem,2.5vw,2.2rem)] text-ink-900 leading-[1.28]">
                “{siteConfig.vision}”
              </blockquote>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-brand-900/15 lg:pl-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
                Our Mission
              </p>
              <p className="text-base md:text-lg text-ink-700 leading-relaxed">
                {siteConfig.mission}
              </p>
            </div>
          </div>

          <SectionHeading
            eyebrow="What guides every member"
            title="Our eight core values"
            className="mb-8"
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {siteConfig.coreValues.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <div key={val.title} className="h-full">
                  <Card interactive className="p-3.5 sm:p-5 h-full">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-sand-100 text-brand-700 flex items-center justify-center mb-2 sm:mb-3 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base sm:text-lg font-medium text-ink-900 mb-1 sm:mb-1.5 leading-snug">{val.title}</h3>
                    <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">{val.description}</p>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Constitutional Objectives */}
      <section className="bg-white py-12 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="From our constitution"
            title="Coalition objectives"
            description="Our shared mandate across Kisii County centres on child protection, family strengthening, and lawful accountability."
            className="mb-8 md:mb-10"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-brand-900/10 border-t border-b border-brand-900/10">
            {constitutionalObjectives.map((objective, idx) => (
              <div key={objective} className={!showAllObjectives && idx >= 4 ? 'hidden sm:block' : ''}>
                <div className="py-3.5 sm:py-5 flex items-baseline gap-3 sm:gap-4">
                  <span className="font-[var(--font-display)] text-xl sm:text-2xl font-medium text-brand-700 shrink-0 tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="text-sm md:text-base text-ink-700 leading-relaxed">{objective}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 sm:hidden">
            <button
              type="button"
              onClick={() => setShowAllObjectives((prev) => !prev)}
              aria-expanded={showAllObjectives}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-4 cursor-pointer min-h-[36px]"
            >
              <span>{showAllObjectives ? 'Show fewer objectives' : `Show all ${constitutionalObjectives.length} objectives`}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${showAllObjectives ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>

      {/* Governance & Leadership */}
      <section className="bg-sand-100 py-12 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Coalition governance"
            title="General Meeting & Executive Committee"
            description="Representing registered Charitable Children’s Institutions across Kisii County under shared accountability and child safeguarding standards."
            className="mb-8"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <Card>
              <h3 className="text-xl font-medium text-ink-900 mb-2">
                {governanceOverview.highestBody}
              </h3>
              <p className="text-sm md:text-base text-ink-700 leading-relaxed">
                {governanceOverview.highestBodyDescription}
              </p>
            </Card>
            <Card>
              <h3 className="text-xl font-medium text-ink-900 mb-2">Executive Committee</h3>
              <p className="text-sm md:text-base text-ink-700 leading-relaxed">
                {governanceOverview.executiveDescription}
              </p>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadershipTeam.map((member) => (
              <div key={member.id} className="h-full">
                <TeamCard member={member} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Area of Operation */}
      <section className="bg-white py-12 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Area of operation"
                title="Serving Kisii Central and families across Kisii County"
                description="Coordinating from Kisii Central, our registered member Charitable Children’s Institutions operate in Nyaribari Chache, Nyaribari Masaba, and Kisii Central while partnering with the Department of Children’s Services on family tracing and referrals across Kisii County."
              />
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink-700">
                <MapPin className="w-4 h-4 text-brand-600" aria-hidden="true" />
                {siteConfig.address}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/members" variant="primary">
                  Browse member institutions
                </Button>
                <Button to="/contact" variant="secondary">
                  Contact our office
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-brand-900/10 overflow-hidden bg-sand-100 p-3">
                <KisiiCountyMapSvg className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
