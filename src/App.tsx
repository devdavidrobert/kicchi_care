/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './context/LanguageContext';
import { ToastProvider } from './context/ToastContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingReportButton } from './components/FloatingReportButton';
import { MobileStickyBar } from './components/MobileStickyBar';
import { ToastViewport } from './components/Toast';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((module) => ({ default: module.HomePage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((module) => ({ default: module.AboutPage }))
);
const ProgrammesPage = lazy(() =>
  import('./pages/ProgrammesPage').then((module) => ({ default: module.ProgrammesPage }))
);
const VolunteerPage = lazy(() =>
  import('./pages/VolunteerPage').then((module) => ({ default: module.VolunteerPage }))
);
const MembersPage = lazy(() =>
  import('./pages/MembersPage').then((module) => ({ default: module.MembersPage }))
);
const MemberDetailPage = lazy(() =>
  import('./pages/MemberDetailPage').then((module) => ({ default: module.MemberDetailPage }))
);
const ReintegrationPage = lazy(() =>
  import('./pages/ReintegrationPage').then((module) => ({ default: module.ReintegrationPage }))
);
const GetInvolvedPage = lazy(() =>
  import('./pages/GetInvolvedPage').then((module) => ({ default: module.GetInvolvedPage }))
);
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then((module) => ({ default: module.ResourcesPage }))
);
const SafeguardingPage = lazy(() =>
  import('./pages/SafeguardingPage').then((module) => ({ default: module.SafeguardingPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((module) => ({ default: module.PrivacyPage }))
);
const ReportPage = lazy(() =>
  import('./pages/ReportPage').then((module) => ({ default: module.ReportPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((module) => ({ default: module.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage }))
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function AppRoutes() {
  return (
    <Suspense fallback={<div className="min-h-[50vh]" role="status" aria-label="Loading page" />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/programmes" element={<ProgrammesPage />} />
        <Route path="/volunteer" element={<VolunteerPage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/members/:slug" element={<MemberDetailPage />} />
        <Route path="/reintegration" element={<ReintegrationPage />} />
        <Route path="/get-involved" element={<GetInvolvedPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/safeguarding" element={<SafeguardingPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ToastProvider>
          <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col bg-cream text-ink-900">
              <Header />
              <main id="main-content" className="flex-1">
                <AppRoutes />
              </main>
              <Footer />
              <FloatingReportButton />
              <MobileStickyBar />
              <ToastViewport />
            </div>
          </BrowserRouter>
        </ToastProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
