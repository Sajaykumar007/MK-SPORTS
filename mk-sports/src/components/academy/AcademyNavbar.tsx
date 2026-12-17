import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Award, Menu, X } from 'lucide-react';

const portalNavLinks = [
  { name: 'Home', href: '/academies', end: true },
  { name: 'About Academy', href: '/academies/about', end: false },
  { name: 'Sports & Coaches', href: '/academies/sports-coaches', end: false },
  { name: 'Locations', href: '/academies/locations', end: false },
  { name: 'Partners', href: '/academies/partners', end: false },
  { name: 'Contact / Enquiry', href: '/academies/enquiry', end: false },
];

export default function AcademyNavbar() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const isOpen = openPath === pathname;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenPath(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleNavClick = (targetPath: string) => {
    setOpenPath(null);
    if (pathname === targetPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-navy/92 border-brand-orange/35 shadow-glass'
          : 'bg-brand-black/75 border-white/10'
      }`}
    >
      {/* Top Electric Academy Accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-brand-orange via-brand-gold to-brand-blue opacity-90" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Academy Portal Brand */}
          <Link
            to="/academies"
            onClick={() => handleNavClick('/academies')}
            className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-lg"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-orange to-brand-gold flex items-center justify-center shadow-glow-orange group-hover:scale-105 transition-transform">
              <Award className="w-5 h-5 text-brand-black" />
            </div>
            <div className="leading-tight">
              <span className="block font-display text-xl sm:text-2xl tracking-wider text-white whitespace-nowrap">
                MK <span className="text-gradient">ACADEMY</span>
              </span>
              <span className="block text-[9px] sm:text-[10px] text-brand-blue tracking-[0.18em] uppercase whitespace-nowrap">
                Official Coaching Portal
              </span>
            </div>
          </Link>

          {/* Desktop Portal Navigation */}
          <nav aria-label="Academy portal navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
            {portalNavLinks.slice(0, -1).map((link) => {
              const isCurrent = link.end ? pathname === link.href : pathname.startsWith(link.href);
              return (
                <NavLink
                  key={link.href}
                  to={link.href}
                  end={link.end}
                  onClick={() => handleNavClick(link.href)}
                  className={({ isActive }) =>
                    `relative py-2 text-xs xl:text-[13px] font-semibold uppercase tracking-wide whitespace-nowrap transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-gray-300 hover:text-white'
                    }`
                  }
                >
                  {link.name}
                  {isCurrent && (
                    <motion.span
                      layoutId="academy-nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-brand-orange via-brand-gold to-brand-blue"
                    />
                  )}
                </NavLink>
              );
            })}

            <NavLink
              to="/academies/enquiry"
              onClick={() => handleNavClick('/academies/enquiry')}
              className={({ isActive }) =>
                `btn-shine px-5 py-2.5 rounded-lg font-bold text-xs xl:text-sm uppercase tracking-wider transition-all duration-300 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-gold to-brand-orange text-brand-black shadow-glow-orange'
                    : 'bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white hover:scale-[1.03]'
                }`
              }
            >
              Contact / Enquiry
            </NavLink>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-brand-blue glass-card border border-white/15 hover:border-brand-blue/40 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0"
              title="Return to MK Sports main website"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Main Site
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
              aria-label={isOpen ? 'Close academy menu' : 'Open academy menu'}
              aria-expanded={isOpen}
              aria-controls="academy-mobile-menu"
              className="text-white hover:text-brand-orange transition-colors p-2 rounded-lg glass-card border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="academy-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-brand-navy/95 backdrop-blur-xl border-t border-white/10 shadow-2xl"
          >
            <div className="px-4 py-5 space-y-1.5 max-h-[calc(100vh-5.2rem)] overflow-y-auto">
              {portalNavLinks.slice(0, -1).map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  end={link.end}
                  onClick={() => handleNavClick(link.href)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-wide transition-all border-l-2 ${
                      isActive
                        ? 'bg-brand-orange/15 text-brand-orange border-brand-orange'
                        : 'text-gray-300 border-transparent hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <div className="pt-3 space-y-2.5">
                <NavLink
                  to="/academies/enquiry"
                  onClick={() => handleNavClick('/academies/enquiry')}
                  className={({ isActive }) =>
                    `btn-shine block text-center px-6 py-3.5 rounded-lg font-bold text-sm uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-brand-gold text-brand-black'
                        : 'bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white'
                    }`
                  }
                >
                  Contact / Enquiry
                </NavLink>

                <Link
                  to="/"
                  onClick={() => setOpenPath(null)}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-brand-blue glass-card border border-white/10 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to MK Sports Main Site
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
