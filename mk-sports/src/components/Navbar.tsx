import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Trophy } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Sports Academy', href: '/academy' },
  { name: 'Academies', href: '/academies' },
  { name: 'Programs', href: '/programs' },
  { name: 'Events', href: '/events' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Achievements', href: '/achievements' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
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
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl w-full transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-brand-navy/90 border-brand-blue/25 shadow-glass'
          : 'bg-brand-black/70 border-white/10'
      }`}
    >
      {/* Top Energy Hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-brand-blue via-brand-orange to-brand-neon opacity-80" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo Section */}
          <Link
            to="/"
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-orange/25 to-brand-blue/20 border border-white/15 flex items-center justify-center group-hover:border-brand-orange/60 group-hover:shadow-glow-orange transition-all duration-300">
              <Trophy className="w-5 h-5 text-brand-orange transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="leading-tight">
              <h1 className="font-display text-xl sm:text-2xl tracking-wider text-white whitespace-nowrap">
                MK <span className="text-gradient">SPORTS</span>
              </h1>
              <p className="text-[9px] sm:text-[10px] text-brand-blue tracking-[0.18em] uppercase whitespace-nowrap">
                And Organisations
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-3.5 xl:gap-5">
            {navLinks.map((link) => {
              const isCurrent =
                link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <NavLink
                  key={link.name}
                  to={link.href}
                  end={link.href === '/'}
                  onClick={() => handleNavClick(link.href)}
                  className={({ isActive }) =>
                    `relative py-2 text-xs xl:text-[13px] font-semibold uppercase tracking-wide whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:text-brand-orange ${
                      isActive ? 'text-white' : 'text-gray-300 hover:text-white'
                    }`
                  }
                >
                  {link.name}
                  {isCurrent && (
                    <motion.span
                      layoutId="main-nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-brand-orange via-brand-gold to-brand-blue"
                    />
                  )}
                </NavLink>
              );
            })}

            <NavLink
              to="/join"
              onClick={() => handleNavClick('/join')}
              className={({ isActive }) =>
                `btn-shine px-5 py-2.5 rounded-md font-bold text-xs xl:text-sm uppercase tracking-wider transition-all duration-300 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-gold to-brand-orange text-brand-black shadow-glow-orange'
                    : 'bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white hover:scale-[1.03]'
                }`
              }
            >
              Join Now
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-menu"
              className="text-white hover:text-brand-orange transition-colors p-2 rounded-lg glass-card border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-brand-navy/95 backdrop-blur-xl border-t border-white/10 shadow-2xl"
          >
            <div className="px-4 py-5 space-y-1.5 max-h-[calc(100vh-5.2rem)] overflow-y-auto">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  end={link.href === '/'}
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
              <div className="pt-3">
                <NavLink
                  to="/join"
                  onClick={() => handleNavClick('/join')}
                  className={({ isActive }) =>
                    `btn-shine block text-center px-6 py-3.5 rounded-lg font-bold text-sm uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-brand-gold text-brand-black'
                        : 'bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white'
                    }`
                  }
                >
                  Join Now
                </NavLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
