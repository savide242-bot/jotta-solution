import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Lightbox from './components/Lightbox';
import ScrollProgressBar from './components/ScrollProgressBar';
import { ProjectProvider } from './context/ProjectContext';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AnimatedMain() {
  const location = useLocation();

  return (
    <main key={location.pathname} className="flex-grow animate-page-enter">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/servicos" element={<Services />} />
        <Route path="/servicos/:slug" element={<ServiceDetail />} />
        <Route path="/projetos" element={<Projects />} />
        <Route path="/projetos/:id" element={<ProjectDetail />} />
        <Route path="/contactos" element={<Contact />} />

        {/* Dedicated Campaign Landing URLs */}
        <Route path="/construcao-civil" element={<ServiceDetail defaultSlug="construcao-civil" />} />
        <Route path="/pintura-residencial" element={<ServiceDetail defaultSlug="pintura-residencial" />} />
        <Route path="/desenho-de-plantas" element={<ServiceDetail defaultSlug="desenho-de-plantas" />} />
        <Route path="/instalacoes-eletricas" element={<ServiceDetail defaultSlug="engenharia-e-eletricidade" />} />
        <Route path="/refrigeracao" element={<ServiceDetail defaultSlug="refrigeracao" />} />
        <Route path="/canalizacao" element={<ServiceDetail defaultSlug="canalizacao" />} />
        <Route path="/cftv" element={<ServiceDetail defaultSlug="seguranca-eletronica" />} />
        <Route path="/starlink" element={<ServiceDetail defaultSlug="seguranca-eletronica" />} />
        <Route path="/portoes-automaticos" element={<ServiceDetail defaultSlug="seguranca-eletronica" />} />

        <Route path="*" element={<Home />} />
      </Routes>
    </main>
  );
}

export default function App() {
  return (
    <ProjectProvider>
      <Router>
        <ScrollToTop />
        <ScrollProgressBar />
        <div className="flex flex-col min-h-screen bg-brand-cream text-slate-800 selection:bg-brand-cyan-500 selection:text-white">
          <Navbar />

          <AnimatedMain />

          <Footer />
          <Lightbox />
          <WhatsAppButton />
        </div>
      </Router>
    </ProjectProvider>
  );
}
