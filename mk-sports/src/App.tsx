import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutPreview from './components/AboutPreview';
import FeaturedSports from './components/FeaturedSports';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import StadiumBackground from './components/StadiumBackground';
import SportsLoader from './components/SportsLoader';
import { PageTransition } from './components/MotionPrimitives';
import AcademyLayout from './components/academy/AcademyLayout';

const About = lazy(() => import('./pages/About'));
const Academy = lazy(() => import('./pages/Academy'));
const Programs = lazy(() => import('./pages/Programs'));
const Events = lazy(() => import('./pages/Events'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const Join = lazy(() => import('./pages/Join'));
const Achievements = lazy(() => import('./pages/Achievements'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

const AcademyHome = lazy(() => import('./pages/academy/AcademyHome'));
const AboutAcademy = lazy(() => import('./pages/academy/AboutAcademy'));
const SportsAndCoaches = lazy(() => import('./pages/academy/SportsAndCoaches'));
const AcademyLocations = lazy(() => import('./pages/academy/AcademyLocations'));
const AcademyPartners = lazy(() => import('./pages/academy/AcademyPartners'));
const AcademyEnquiry = lazy(() => import('./pages/academy/AcademyEnquiry'));

const routeTitles: Record<string, string> = {
  '/': 'MK Sports and Organisations | Premier Sports Academy in Coimbatore',
  '/about': 'About Us | MK Sports and Organisations',
  '/academy': 'Sports Academy | MK Sports and Organisations',
  '/programs': 'Training Programs | MK Sports and Organisations',
  '/events': 'Events & Tournaments | MK Sports and Organisations',
  '/gallery': 'Gallery | MK Sports and Organisations',
  '/achievements': 'Achievements | MK Sports and Organisations',
  '/contact': 'Contact Us | MK Sports and Organisations',
  '/join': 'Join Now | MK Sports and Organisations',
  '/admin/login': 'Admin Login | MK Sports and Organisations',
  '/admin': 'Admin Dashboard | MK Sports and Organisations',
  '/academies': 'MK Sports Academy Portal | Coaching, Sports & Admissions',
  '/academies/about': 'About Academy | MK Sports Academy Portal',
  '/academies/sports-coaches': 'Sports & Coaches | MK Sports Academy Portal',
  '/academies/locations': 'Academy Locations | MK Sports Academy Portal',
  '/academies/partners': 'Partners & Tie-ups | MK Sports Academy Portal',
  '/academies/enquiry': 'Enquiry | MK Sports Academy Portal',
};

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.title = routeTitles[pathname] ?? 'MK Sports and Organisations';
  }, [pathname]);

  return null;
}

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-white/15 border-t-brand-orange border-r-brand-blue animate-spin" />
    </div>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedSports />
    </>
  );
}

function App() {
  const { pathname } = useLocation();
  const isAcademyPortal = pathname === '/academies' || pathname.startsWith('/academies/');

  return (
    <MotionConfig reducedMotion="user">
      <SportsLoader />
      <StadiumBackground />
      <ScrollToTop />

      <div className="relative z-10 min-h-screen text-white">
        {isAcademyPortal ? (
          <AcademyLayout>
            <PageTransition routeKey={pathname}>
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/academies" element={<AcademyHome />} />
                  <Route path="/academies/about" element={<AboutAcademy />} />
                  <Route path="/academies/sports-coaches" element={<SportsAndCoaches />} />
                  <Route path="/academies/locations" element={<AcademyLocations />} />
                  <Route path="/academies/partners" element={<AcademyPartners />} />
                  <Route path="/academies/enquiry" element={<AcademyEnquiry />} />
                  <Route path="/academies/contact" element={<Navigate to="/academies/enquiry" replace />} />
                  <Route path="/academies/*" element={<Navigate to="/academies" replace />} />
                </Routes>
              </Suspense>
            </PageTransition>
          </AcademyLayout>
        ) : (
          <div className="min-h-screen text-white flex flex-col">
            <Navbar />
            <main className="flex-1">
              <PageTransition routeKey={pathname}>
                <Suspense fallback={<RouteFallback />}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/academy" element={<Academy />} />
                    <Route path="/programs" element={<Programs />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/join" element={<Join />} />
                    <Route path="/achievements" element={<Achievements />} />
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Suspense>
              </PageTransition>
            </main>
            <Footer />
            <WhatsAppButton />
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
