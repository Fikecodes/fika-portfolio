import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import LoadingScreen from './components/common/LoadingScreen';
import AmbientBackground from './components/common/AmbientBackground';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';

const AboutSection = lazy(() => import('./components/sections/AboutSection'));
const SkillsSection = lazy(() => import('./components/sections/SkillsSection'));
const ServicesSection = lazy(() => import('./components/sections/ServicesSection'));
const PortfolioSection = lazy(() => import('./components/sections/PortfolioSection'));
const ExperienceSection = lazy(() => import('./components/sections/ExperienceSection'));
const TestimonialsSection = lazy(() => import('./components/sections/TestimonialsSection'));
const ContactSection = lazy(() => import('./components/sections/ContactSection'));
const CvSection = lazy(() => import('./components/sections/CvSection'));
const NotFoundPage = lazy(() => import('./components/layout/NotFoundPage'));

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function PageShell({ children }) {
  return (
    <div className="min-h-screen flex flex-col relative bg-[#FFFBF7] dark:bg-[#0D0907] text-[#23140B] dark:text-white transition-colors duration-300">
      <AmbientBackground />
      <Navbar />
      <main id="main-content" className="relative z-10 flex-1">
        <Suspense fallback={<LoadingScreen label="Loading page..." />}>
          {children}
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTopOnNavigate />
          <PageShell>
            <Routes>
              <Route path="/" element={<HeroSection />} />
              <Route path="/about" element={<AboutSection />} />
              <Route path="/skills" element={<SkillsSection />} />
              <Route path="/services" element={<ServicesSection />} />
              <Route path="/portfolio" element={<PortfolioSection />} />
              <Route path="/experience" element={<ExperienceSection />} />
              <Route path="/testimonials" element={<TestimonialsSection />} />
              <Route path="/cv" element={<CvSection />} />
              <Route path="/contact" element={<ContactSection />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </PageShell>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
