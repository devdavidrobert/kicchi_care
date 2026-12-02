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
import { KitengeDivider } from '../components/KitengeDivider';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';
import { MotionItem, MotionSection, MotionStagger } from '../components/MotionSection';
import { KisiiCountyMapSvg } from '../components/illustrations/EditorialIllustrations';

const valueIcons = [ShieldCheck, Heart, Users, Scale, Award, HandHeart, Lock, Handshake];

export function AboutPage() {
  usePageMeta(
    'About KICCHI-Care',
    'Learn about KICCHI-Care Reform and Reintegration Kisii: our coalition story, vision, mission, core values, governance, and constitutional objectives.'
  );

  return (
    <>
      <section className="relative bg-cream overflow-hidden pt-14 pb-16 md:py-24">
        <PageBackdrop src={siteImages.communityMeeting} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 mb-3">
              {siteConfig.organizationName}
            </p>
            <h1 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-semibold text-ink-900 leading-[1.08]">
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
      <section className="bg-white py-20 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-12 rounded-2xl bg-brand-50/70 border border-brand-900/10 p-6 md:p-8">
            <p className="text-xs font-semibold text-brand-700 mb-1.5">
              {coalitionFoundingStatement.eyebrow}
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-ink-900 leading-snug">
              {coalitionFoundingStatement.title}
            </h2>
            <p className="mt-3 text-base text-ink-700 leading-relaxed max-w-4xl">
              {coalitionFoundingStatement.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <Card className="bg-cream p-6">
                <div className="flex flex-col sm:flex-row lg:flex-col items-start gap-5">
                  <div className="w-28 aspect-[4/5] rounded-2xl overflow-hidden border border-brand-900/15 bg-brand-100/70 shrink-0 shadow-sm">
                    <img
                      src={founderBiography.photo}
                      alt={`${founderBiography.name} portrait`}
                      width={480}
                      height={600}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-700 mb-1">
                      {founderBiography.role}
                    </p>
                    <h2 className="text-2xl font-semibold text-ink-900 leading-snug">
                      {founderBiography.name}
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-700 leading-relaxed">
                      {founderBiography.title}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-brand-900/10 space-y-2.5 text-sm text-ink-700">
                  <p className="text-xs font-semibold text-ink-900">
                    Connect with Bishop Robert
                  </p>
                  <p className="text-[13px] text-ink-600 leading-relaxed">
                    Interested in learning more about Bishop Robert’s work or connecting with KICCHI-Care Reform and Reintegration CBO?
                  </p>
                  <div className="pt-1 space-y-2">
                    <a
                      href={`tel:${founderBiography.contact.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline underline-offset-4"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{founderBiography.contact.phone}</span>
                    </a>
                    {founderBiography.contact.emails.map((email) => (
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
              </Card>

              {/* Official CBO Registration Card */}
              <Card className="bg-brand-50/70 p-6">
                <div className="flex items-center gap-2.5 mb-3">
                  <FileBadge2 className="w-5 h-5 text-brand-700 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-ink-900">
                    Official CBO Registration
                  </h3>
                </div>
                <p className="text-[13px] text-ink-600 leading-relaxed mb-4">
                  {siteConfig.registrationDetails.certificateType} · {siteConfig.registrationDetails.act}
                </p>
                <dl className="space-y-2 text-xs">
                  <div className="flex justify-between gap-3 pb-1.5 border-b border-brand-900/10">
                    <dt className="text-ink-500">Group Name</dt>
                    <dd className="font-semibold text-ink-900 text-right">
                      {siteConfig.registrationDetails.groupName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 pb-1.5 border-b border-brand-900/10">
                    <dt className="text-ink-500">Registration No.</dt>
                    <dd className="font-semibold text-ink-900 tabular-nums">
                      {siteConfig.registrationDetails.registrationNo}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 pb-1.5 border-b border-brand-900/10">
                    <dt className="text-ink-500">Serial No.</dt>
                    <dd className="font-semibold text-ink-900 tabular-nums">
                      {siteConfig.registrationDetails.serialNo}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 pb-1.5 border-b border-brand-900/10">
                    <dt className="text-ink-500">Date Registered</dt>
                    <dd className="font-semibold text-ink-900 tabular-nums">
                      {siteConfig.registrationDetails.dateOfRegistration}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-500">Jurisdiction</dt>
                    <dd className="font-medium text-ink-700 text-right">
                      {siteConfig.registrationDetails.subLocation} · {siteConfig.registrationDetails.division} · {siteConfig.registrationDetails.constituency} · {siteConfig.registrationDetails.county} County
                    </dd>
                  </div>
                </dl>
              </Card>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div>
                <SectionHeading
                  eyebrow="Co-Founder biography · 25+ years of service"
                  title="Leadership rooted in ministry, sociology, and child welfare"
                />
                <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed">
                  {founderBiography.summary}
                </p>
                <p className="mt-4 text-base text-ink-700 leading-relaxed">
                  {founderBiography.closingNote}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                      <Briefcase className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink-900">Organizations &amp; Leadership</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-ink-700 leading-relaxed">
                    {founderBiography.roles.map((role) => (
                      <li key={role} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0" aria-hidden="true" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink-900">Educational Qualifications</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-ink-700 leading-relaxed">
                    {founderBiography.qualifications.map((qual) => (
                      <li key={qual} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sun-500 mt-2 shrink-0" aria-hidden="true" />
                        <span>{qual}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </div>

          {/* Institution Administrator & Social Worker Biography */}
          <div className="mt-16 pt-14 border-t border-brand-900/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <Card className="bg-cream p-6">
                <div className="flex flex-col sm:flex-row lg:flex-col items-start gap-5">
                  <div className="w-28 aspect-[4/5] rounded-2xl overflow-hidden border border-brand-900/15 bg-brand-100/70 shrink-0 shadow-sm">
                    <img
                      src={benterBiography.photo}
                      alt={`${benterBiography.name} portrait`}
                      width={480}
                      height={600}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-700 mb-1">
                      {benterBiography.role}
                    </p>
                    <h2 className="text-2xl font-semibold text-ink-900 leading-snug">
                      {benterBiography.name}
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-700 leading-relaxed">
                      Home of Grace Care Centre · Kiogoro, Kisii
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-brand-900/10 space-y-2.5 text-sm text-ink-700">
                  <p className="text-xs font-semibold text-ink-900">
                    Connect with Benter
                  </p>
                  <p className="text-[13px] text-ink-600 leading-relaxed">
                    Interested in learning more about Benter’s work or connecting with KICCHI-Care Reform and Reintegration CBO?
                  </p>
                  <div className="pt-1 space-y-2">
                    <a
                      href={`tel:${benterBiography.contact.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline underline-offset-4"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{benterBiography.contact.phone}</span>
                    </a>
                    <a
                      href={`mailto:${benterBiography.contact.email}`}
                      className="flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline underline-offset-4 break-all"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{benterBiography.contact.email}</span>
                    </a>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div>
                <SectionHeading
                  eyebrow="Care reform & case management · 17 years of service"
                  title={benterBiography.title}
                />
                <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed">
                  {benterBiography.summary}
                </p>
                <p className="mt-4 text-base text-ink-700 leading-relaxed">
                  {benterBiography.details}
                </p>
                <p className="mt-4 text-base text-ink-700 leading-relaxed">
                  {benterBiography.closingNote}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                      <Briefcase className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink-900">Roles &amp; Practice</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-ink-700 leading-relaxed">
                    {benterBiography.roles.map((role) => (
                      <li key={role} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0" aria-hidden="true" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink-900">Education Background</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-ink-700 leading-relaxed">
                    {benterBiography.qualifications.map((qual) => (
                      <li key={qual} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sun-500 mt-2 shrink-0" aria-hidden="true" />
                        <span>{qual}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </div>

          {/* Coalition Secretary Biography */}
          <div className="mt-16 pt-14 border-t border-brand-900/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <Card className="bg-cream p-6">
                <div className="flex flex-col sm:flex-row lg:flex-col items-start gap-5">
                  <div className="w-28 aspect-[4/5] rounded-2xl overflow-hidden border border-brand-900/15 bg-brand-100/70 shrink-0 shadow-sm">
                    <img
                      src={marySamuelBiography.photo}
                      alt={`${marySamuelBiography.name} portrait`}
                      width={480}
                      height={600}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-700 mb-1">
                      {marySamuelBiography.role}
                    </p>
                    <h2 className="text-2xl font-semibold text-ink-900 leading-snug">
                      {marySamuelBiography.name}
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-700 leading-relaxed">
                      Hope Center Kiamokama · Kisii, Kenya
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-brand-900/10 space-y-2.5 text-sm text-ink-700">
                  <p className="text-xs font-semibold text-ink-900">
                    Connect with Mary Samuel
                  </p>
                  <p className="text-[13px] text-ink-600 leading-relaxed">
                    Interested in learning more about Mary’s work or connecting with KICCHI-Care Reform and Reintegration CBO?
                  </p>
                  <div className="pt-1 space-y-2">
                    <a
                      href={`tel:${marySamuelBiography.contact.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline underline-offset-4"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{marySamuelBiography.contact.phone}</span>
                    </a>
                    <a
                      href={`mailto:${marySamuelBiography.contact.email}`}
                      className="flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline underline-offset-4 break-all"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{marySamuelBiography.contact.email}</span>
                    </a>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div>
                <SectionHeading
                  eyebrow="Coalition Secretary · 26 years of service"
                  title={marySamuelBiography.title}
                />
                <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed">
                  {marySamuelBiography.summary}
                </p>
                <p className="mt-4 text-base text-ink-700 leading-relaxed">
                  {marySamuelBiography.details}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                      <Briefcase className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink-900">
                      {marySamuelBiography.institutionHeading}
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm text-ink-700 leading-relaxed">
                    {marySamuelBiography.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink-900">Education Qualification</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-ink-700 leading-relaxed">
                    {marySamuelBiography.qualifications.map((qual) => (
                      <li key={qual} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sun-500 mt-2 shrink-0" aria-hidden="true" />
                        <span>{qual}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </div>

          {/* Faithful Children's Home Co-Founder Biography */}
          <div className="mt-16 pt-14 border-t border-brand-900/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <Card className="bg-cream p-6">
                <div className="flex flex-col sm:flex-row lg:flex-col items-start gap-5">
                  <div className="w-28 aspect-[4/5] rounded-2xl overflow-hidden border border-brand-900/15 bg-brand-100/70 shrink-0 shadow-sm">
                    <img
                      src={richardAndHylineBiography.photo}
                      alt={`${richardAndHylineBiography.name} portrait`}
                      width={480}
                      height={600}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-700 mb-1">
                      {richardAndHylineBiography.role}
                    </p>
                    <h2 className="text-2xl font-semibold text-ink-900 leading-snug">
                      {richardAndHylineBiography.name}
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-700 leading-relaxed">
                      {richardAndHylineBiography.institution}
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div>
                <SectionHeading
                  eyebrow="Co-Founder · Faithful Children’s Home (Est. 2005)"
                  title={richardAndHylineBiography.title}
                />
                <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed">
                  {richardAndHylineBiography.summary}
                </p>
                <p className="mt-4 text-base text-ink-700 leading-relaxed">
                  {richardAndHylineBiography.details}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                      <Briefcase className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink-900">Coalition &amp; Home Leadership</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-ink-700 leading-relaxed">
                    {richardAndHylineBiography.roles.map((role) => (
                      <li key={role} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0" aria-hidden="true" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink-900">Background &amp; Qualifications</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-ink-700 leading-relaxed">
                    {richardAndHylineBiography.disciplines.map((discipline) => (
                      <li key={discipline} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sun-500 mt-2 shrink-0" aria-hidden="true" />
                        <span>{discipline}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <KitengeDivider />

      {/* Vision, Mission, Core Values */}
      <section className="bg-cream py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14 mb-14 border-b border-brand-900/15 items-start">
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

          <MotionStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {siteConfig.coreValues.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <MotionItem key={val.title} className="h-full">
                  <Card interactive className="p-5 h-full">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center mb-3 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:scale-105">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink-900 mb-1.5">{val.title}</h3>
                    <p className="text-sm text-ink-700 leading-relaxed">{val.description}</p>
                  </Card>
                </MotionItem>
              );
            })}
          </MotionStagger>
        </div>
      </section>

      {/* Constitutional Objectives */}
      <section className="bg-white py-20 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="From our constitution"
            title="Coalition objectives"
            description="Our shared mandate across Kisii County centres on child protection, family strengthening, and lawful accountability."
            className="mb-10"
          />
          <MotionStagger className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-brand-900/10 border-t border-b border-brand-900/10">
            {constitutionalObjectives.map((objective, idx) => (
              <MotionItem key={objective}>
                <div className="py-5 flex items-baseline gap-4">
                  <span className="font-[var(--font-display)] text-2xl font-semibold text-brand-700 shrink-0 tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="text-sm md:text-base text-ink-700 leading-relaxed">{objective}</p>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Governance & Leadership */}
      <section className="bg-cream py-20 md:py-24 border-t border-brand-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Coalition governance"
            title="General Meeting & Executive Committee"
            description="Representing registered Charitable Children’s Institutions across Kisii County under shared accountability and child safeguarding standards."
            className="mb-8"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <Card>
              <h3 className="text-xl font-semibold text-ink-900 mb-2">
                {governanceOverview.highestBody}
              </h3>
              <p className="text-sm md:text-base text-ink-700 leading-relaxed">
                {governanceOverview.highestBodyDescription}
              </p>
            </Card>
            <Card>
              <h3 className="text-xl font-semibold text-ink-900 mb-2">Executive Committee</h3>
              <p className="text-sm md:text-base text-ink-700 leading-relaxed">
                {governanceOverview.executiveDescription}
              </p>
            </Card>
          </div>

          <MotionStagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadershipTeam.map((member) => (
              <MotionItem key={member.id} className="h-full">
                <TeamCard member={member} />
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Area of Operation */}
      <section className="bg-white py-20 md:py-24 border-t border-brand-900/10">
        <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Area of operation"
                title="Serving Kisii Central and sub-counties across Kisii"
                description="Coordinating from Kisii Central, member Charitable Children’s Institutions operate across Kitutu Chache, Nyaribari, Bobasi, Bomachoge, Bonchari, and South Mugirango."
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
              <div className="rounded-2xl border border-brand-900/10 overflow-hidden bg-brand-50 p-3">
                <KisiiCountyMapSvg className="w-full h-auto" />
              </div>
            </div>
          </div>
        </MotionSection>
      </section>
    </>
  );
}
