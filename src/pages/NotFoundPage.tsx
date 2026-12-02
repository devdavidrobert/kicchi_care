import { siteImages } from '../assets/media';
import { usePageMeta } from '../lib/usePageMeta';
import { Button } from '../components/Button';
import { PageBackdrop } from '../components/PageBackdrop';

export function NotFoundPage() {
  usePageMeta('Page Not Found', 'The page you requested could not be found on KICCHI-Care.');

  return (
    <section className="relative bg-cream overflow-hidden py-20 md:py-28">
      <PageBackdrop src={siteImages.heroBackdrop} />
      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-sm font-semibold text-brand-700 mb-2">404 · Page not found</p>
        <h1 className="text-4xl md:text-5xl font-semibold text-ink-900 leading-tight">
          We could not find that page
        </h1>
        <p className="mt-4 text-base md:text-lg text-ink-700 leading-relaxed">
          The link may have moved or been updated. You can return to the home page or reach out to our Kisii Central office.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/" variant="primary" size="lg">
            Back to Home
          </Button>
          <Button to="/contact" variant="secondary" size="lg">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
