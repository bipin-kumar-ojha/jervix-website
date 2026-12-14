import './App.css';
import Header from './components/layout/Header';
import { Routes, Route, Navigate } from 'react-router-dom';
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
import ConnectPage from './pages/Connect/ConnectPage';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<SolutionsPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/brochure" element={<BrochurePage />} />
        <Route path="/connect" element={<ConnectPage />} />
        <Route path="/career" element={<CareerPage />} />
        <Route path="/careers" element={<CareerPage />} />
        <Route path="/careers/internship" element={<Navigate to="/careers" replace />} />
        <Route path="/internship" element={<Navigate to="/careers" replace />} />
        <Route path="/internship/register" element={<Navigate to="/careers" replace />} />
        <Route path="/candidate/dashboard" element={<Navigate to="/careers" replace />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <RequestDemo />
      <Footer />
    </>
  );
}

export default App;
