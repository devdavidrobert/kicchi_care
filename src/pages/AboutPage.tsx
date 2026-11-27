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
  Download,
  MapPin,
} from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import { siteConfig } from '../content/siteConfig';
import { constitutionalObjectives, governanceOverview, leadershipTeam } from '../content/leadership';
import { resourceDocuments } from '../content/resources';
import { downloadTextDocument } from '../lib/utils';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { TeamCard } from '../components/TeamCard';
import { WaveDivider } from '../components/WaveDivider';
import { Button } from '../components/Button';
import { KisiiCountyMapSvg } from '../components/illustrations/EditorialIllustrations';

const valueIcons = [ShieldCheck, Heart, Users, Scale, Award, HandHeart, Lock, Handshake];

export function AboutPage() {
  usePageMeta(
    'About Kicchi-Care',
    'Learn about Kicchi-Care Reform and Reintegration Kisii: our coalition story, vision, mission, core values, governance, and constitutional objectives.'
  );

  return (
    <>
      <section className="bg-cream pt-10 pb-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-700 mb-2">
              {siteConfig.organizationName}
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold text-ink-900 leading-tight">
              A united coalition for children and families in Kisii County
            </h1>
            <p className="mt-5 text-base md:text-lg text-ink-700 leading-relaxed">
              {siteConfig.coalitionSummary}
            </p>
            <p className="mt-3 text-base text-ink-700 leading-relaxed">
              We are a community-based, non-profit initiative rooted in Kisii Central, working collaboratively so every vulnerable child experiences protection, dignity, and the opportunity to belong in a safe family environment.
            </p>
          </div>
        </div>
      </section>

      <WaveDivider from="cream" to="white" />

      {/* Vision, Mission, Core Values */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <Card className="bg-brand-50/60">
              <p className="text-xs font-semibold text-brand-700 mb-2">Our Vision</p>
              <h2 className="text-2xl font-semibold text-ink-900 leading-snug">{siteConfig.vision}</h2>
            </Card>
            <Card className="bg-cream">
              <p className="text-xs font-semibold text-brand-700 mb-2">Our Mission</p>
              <h2 className="text-2xl font-semibold text-ink-900 leading-snug">{siteConfig.mission}</h2>
            </Card>
          </div>

          <SectionHeading
            eyebrow="What guides every member"
            title="Our eight core values"
            className="mb-8"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {siteConfig.coreValues.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <Card key={val.title} className="p-5">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink-900 mb-1.5">{val.title}</h3>
                  <p className="text-sm text-ink-700 leading-relaxed">{val.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <WaveDivider from="white" to="brand" flip />

      {/* Constitutional Objectives */}
      <section className="bg-brand-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="From our constitution"
            title="Coalition objectives"
            description="Our shared mandate across Kisii County centres on child protection, family strengthening, and lawful accountability."
            className="mb-10"
          />
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {constitutionalObjectives.map((objective, idx) => (
              <li
                key={objective}
                className="bg-white rounded-2xl border border-brand-900/10 p-5 flex items-start gap-4 shadow-sm"
              >
                <span className="w-8 h-8 rounded-full bg-brand-600 text-white text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <p className="text-sm md:text-base text-ink-700 leading-relaxed">{objective}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WaveDivider from="brand" to="cream" />

      {/* Governance & Leadership */}
      <section className="bg-cream py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Coalition governance"
            title="General Meeting & Executive Committee"
            description="Leadership placeholders below are editable in /src/content/leadership.ts."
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadershipTeam.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <WaveDivider from="cream" to="white" flip />

      {/* Accountability & Area of Operation */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div>
            <SectionHeading
              eyebrow="Accountability & transparency"
              title="Annual summaries & downloadable governance documents"
              description="Replace these draft summaries with signed, audited PDFs prior to public launch."
              className="mb-8"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resourceDocuments.map((doc) => (
                <Card key={doc.id} className="flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs text-ink-500 mb-1.5">
                      <span className="font-semibold text-brand-700">{doc.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{doc.format}</span>
                    </p>
                    <h3 className="text-lg font-semibold text-ink-900">{doc.title}</h3>
                    <p className="mt-2 text-sm text-ink-700 leading-relaxed">{doc.description}</p>
                  </div>
                  <div className="pt-3 border-t border-brand-900/10 flex items-center justify-between gap-3">
                    <span className="text-xs text-ink-500">{doc.updatedLabel}</span>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => downloadTextDocument(`${doc.id}.txt`, doc.summaryText)}
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      Download summary
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
            <div className="mt-6">
              <Link to="/resources" className="text-sm font-semibold text-brand-700 hover:underline underline-offset-4">
                Visit full Resources &amp; Policies page →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 border-t border-brand-900/10">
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
        </div>
      </section>
    </>
  );
}
