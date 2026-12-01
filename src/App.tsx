/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './context/LanguageContext';
import { ToastProvider } from './context/ToastContext';
import { VolunteerModalProvider } from './context/VolunteerModalContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingReportButton } from './components/FloatingReportButton';
import { ToastViewport } from './components/Toast';
import { VolunteerModal } from './components/VolunteerModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { MembersPage } from './pages/MembersPage';
import { MemberDetailPage } from './pages/MemberDetailPage';
import { ReintegrationPage } from './pages/ReintegrationPage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { SafeguardingPage } from './pages/SafeguardingPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ReportPage } from './pages/ReportPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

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

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ToastProvider>
          <VolunteerModalProvider>
            <BrowserRouter>
              <ScrollToTop />
              <div className="min-h-screen flex flex-col bg-cream text-ink-900">
                <Header />
                <main id="main-content" className="flex-1">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/programmes" element={<ProgrammesPage />} />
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
                </main>
                <Footer />
                <FloatingReportButton />
                <VolunteerModal />
                <ToastViewport />
              </div>
            </BrowserRouter>
          </VolunteerModalProvider>
        </ToastProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
