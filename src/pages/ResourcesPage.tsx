import { Download, FileText } from 'lucide-react';
import { resourceDocuments } from '../content/resources';
import { downloadTextDocument } from '../lib/utils';
import { usePageMeta } from '../lib/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function ResourcesPage() {
  usePageMeta(
    'Resources & Documents',
    'Access downloadable Kicchi-Care governance documents, annual report templates, safeguarding policy, and volunteer code of conduct.'
  );

  return (
    <>
      <section className="bg-cream pt-10 pb-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Resources' }]} />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-700 mb-2">Transparency &amp; guidance</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-ink-900 leading-tight">
              Coalition documents and policies
            </h1>
            <p className="mt-4 text-base md:text-lg text-ink-700 leading-relaxed">
              These downloadable summaries serve as pre-launch placeholders. Replace each file in <code className="font-mono text-sm">/public/documents/</code> with signed, audited PDFs prior to public release.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16 border-t border-brand-900/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
          {resourceDocuments.map((doc) => (
            <Card key={doc.id} className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-500 mb-1">
                      <span className="font-semibold text-brand-700">{doc.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{doc.format}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{doc.updatedLabel}</span>
                    </p>
                    <h2 className="text-xl font-semibold text-ink-900">{doc.title}</h2>
                    <p className="mt-1.5 text-sm text-ink-700 leading-relaxed max-w-2xl">
                      {doc.description}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  className="self-start md:self-center shrink-0"
                  onClick={() => downloadTextDocument(`${doc.id}.txt`, doc.summaryText)}
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
