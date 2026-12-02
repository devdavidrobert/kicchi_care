import { useEffect } from 'react';

const SITE_ORIGIN = 'https://www.kicchi.org';

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | KICCHI CARE Reform and Reintegration CBO`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', `${title} | KICCHI CARE Reform and Reintegration CBO`);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
    const canonicalUrl = new URL(window.location.pathname, SITE_ORIGIN).toString();
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = canonicalUrl;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
  }, [title, description]);
}
