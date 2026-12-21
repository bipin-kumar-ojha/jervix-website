import './App.css';
import { useEffect } from 'react';
import Header from './components/layout/Header';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { DemoPreviewProvider } from './context/DemoPreviewContext';
import Home from './pages/Home/Home';
import Footer from './components/layout/Footer/Footer';
import BlogDetail from './pages/BlogDetail/BlogDetail';
import RequestDemo from './components/RequestDemo/RequestDemo';
import { CareerPage, ContactPage } from './pages/HeaderPages/HeaderMenuPage';
import AboutPage from './pages/About/AboutPage';
import ServicesPage from './pages/Services/ServicesPage';
import ServiceDetailPage from './pages/Services/ServiceDetailPage';
import IndustriesPage from './pages/Industries/IndustriesPage';

import BrochurePage from './pages/Brochure/BrochurePage';
import SolutionsPage from './pages/Solutions/SolutionsPage';
import JervixMailPage from './pages/Products/JervixMailPage';
import HospitalityPage from './pages/Hospitality/HospitalityPage';
import ConnectPage from './pages/Connect/ConnectPage';
import LoginPage from './pages/Auth/LoginPage';
import LeadsDashboardPage from './pages/Dashboard/LeadsDashboardPage';
import LegalPage from './pages/Legal/LegalPage';
import HelpPage from './pages/Legal/HelpPage';
import SiteVisitTracker from './components/Analytics/SiteVisitTracker';
import PartnersPage from './pages/Partners/PartnersPage';
import AdminPartnersPage from './pages/Partners/AdminPartnersPage';
import { privacyPolicyConfig, termsConfig } from './pages/Legal/legalData';
import './styles/editorialHeadings.scss';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  useEffect(() => {
    document.head
      .querySelectorAll('[data-static-seo="true"]')
      .forEach((element) => element.remove());
  }, []);

  return (
    <>
      <Helmet
        defaultTitle="Jervix Technologies | AI Development, Custom Software, Web, Mobile & SaaS Company"
        prioritizeSeoTags
      >
        <meta
          name="description"
          content="Jervix Technologies is an MSME-registered IT & Applied AI company in New Delhi & Patna building custom software, AI assistants & RAG systems, web & mobile apps, SaaS platforms, and cloud solutions."
        />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Jervix Technologies" />
        <meta
          property="og:title"
          content="Jervix Technologies | AI Development, Custom Software, Web, Mobile & SaaS Company"
        />
        <meta
          property="og:description"
          content="Jervix Technologies is an MSME-registered IT & Applied AI company in New Delhi & Patna building custom software, AI assistants & RAG systems, web & mobile apps, SaaS platforms, and cloud solutions."
        />
        <meta property="og:image" content="https://www.jervix.com/assets/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Jervix Technologies | AI Development, Custom Software, Web, Mobile & SaaS Company"
        />
        <meta
          name="twitter:description"
          content="Jervix Technologies is an MSME-registered IT & Applied AI company in New Delhi & Patna building custom software, AI assistants & RAG systems, web & mobile apps, SaaS platforms, and cloud solutions."
        />
        <meta name="twitter:image" content="https://www.jervix.com/assets/logo.png" />
      </Helmet>
      <ScrollToTop />
      <SiteVisitTracker />
      <DemoPreviewProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<Navigate to="/solutions" replace />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/products/jervixmail" element={<JervixMailPage />} />
          <Route path="/jervixmail" element={<Navigate to="/products/jervixmail" replace />} />
          <Route path="/products/email-campaign" element={<Navigate to="/products/jervixmail" replace />} />
          <Route path="/email-campaign" element={<Navigate to="/products/jervixmail" replace />} />
          <Route path="/jervixone" element={<Navigate to="/solutions" replace />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/hospitality" element={<HospitalityPage />} />
          <Route path="/restaurant-banquet" element={<Navigate to="/hospitality" replace />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/web-development" element={<Navigate to="/services/web-applications" replace />} />
          <Route path="/services/mobile-app-development" element={<Navigate to="/services/mobile-applications" replace />} />
          <Route path="/services/wordpress-development" element={<Navigate to="/services/wordpress-ecommerce" replace />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/brochure" element={<BrochurePage />} />
          <Route path="/connect" element={<ConnectPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/admin/partners" element={<AdminPartnersPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<LeadsDashboardPage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/careers" element={<CareerPage />} />
          <Route path="/careers/internship" element={<Navigate to="/careers" replace />} />
          <Route path="/internship" element={<Navigate to="/careers" replace />} />
          <Route path="/internship/register" element={<Navigate to="/careers" replace />} />
          <Route path="/candidate/dashboard" element={<Navigate to="/careers" replace />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<LegalPage doc={privacyPolicyConfig} />} />
          <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
          <Route path="/terms-and-conditions" element={<LegalPage doc={termsConfig} />} />
          <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <RequestDemo />
        <Footer />
      </DemoPreviewProvider>
    </>
  );
}

export default App;
