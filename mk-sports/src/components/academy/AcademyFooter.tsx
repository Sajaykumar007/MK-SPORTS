import { Link } from 'react-router-dom';
import { ArrowLeft, Award, Mail, MapPin, Phone } from 'lucide-react';
import { ACADEMY_SPORTS, MAIN_ACADEMY_LOCATION } from '../../data/academyData';

const CURRENT_YEAR = new Date().getFullYear();

const portalLinks = [
  { label: 'Academy Home', to: '/academies' },
  { label: 'About Academy', to: '/academies/about' },
  { label: 'Sports & Coaches', to: '/academies/sports-coaches' },
  { label: 'Academy Locations', to: '/academies/locations' },
  { label: 'Partners & Tie-ups', to: '/academies/partners' },
  { label: 'Contact / Enquiry', to: '/academies/enquiry' },
];

export default function AcademyFooter() {
  return (
    <footer className="relative z-10 bg-brand-navy/75 backdrop-blur-xl border-t border-brand-orange/25 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Portal Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-orange to-brand-gold flex items-center justify-center shadow-glow-orange">
                <Award className="w-5 h-5 text-brand-black" />
              </div>
              <div>
                <h2 className="font-display text-2xl text-white tracking-wider leading-none">
                  MK <span className="text-gradient">ACADEMY</span>
                </h2>
                <p className="text-brand-blue text-[10px] uppercase tracking-[0.2em]">
                  Official Coaching Portal
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Dedicated sports training portal of MK Sports and Organisations — structured coaching
              across 6 disciplines for athletes of all age groups in Coimbatore.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-brand-blue glass-card border border-white/15 hover:border-brand-blue/40 px-4 py-2.5 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              MK Sports Main Site
            </Link>
          </div>

          {/* Portal Pages */}
          <div>
            <h3 className="font-display text-xl text-white mb-5 tracking-wide">Portal Navigation</h3>
            <ul className="space-y-3">
              {portalLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-brand-orange text-sm transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-brand-blue rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sports Disciplines */}
          <div>
            <h3 className="font-display text-xl text-white mb-5 tracking-wide">Sports Offered</h3>
            <ul className="space-y-3">
              {ACADEMY_SPORTS.map((sport) => (
                <li key={sport.id}>
                  <Link
                    to={`/academies/sports-coaches?sport=${encodeURIComponent(sport.name)}`}
                    className="text-gray-400 hover:text-brand-gold text-sm transition-colors flex items-center justify-between"
                  >
                    <span>{sport.name}</span>
                    <span className="text-xs text-gray-500">{sport.ages}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academy Contact */}
          <div>
            <h3 className="font-display text-xl text-white mb-5 tracking-wide">Academy Desk</h3>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">{MAIN_ACADEMY_LOCATION.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-blue shrink-0" />
                <a
                  href={`tel:${MAIN_ACADEMY_LOCATION.phone.replace(/\s+/g, '')}`}
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {MAIN_ACADEMY_LOCATION.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-neon shrink-0" />
                <a
                  href={`mailto:${MAIN_ACADEMY_LOCATION.email}`}
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {MAIN_ACADEMY_LOCATION.email}
                </a>
              </li>
            </ul>
            <Link
              to="/academies/enquiry"
              className="btn-shine block text-center bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
            >
              Submit Academy Enquiry
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {CURRENT_YEAR} MK Sports Academy Portal — MK Sports and Organisations.
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-500 uppercase tracking-wider">
            <Link to="/academies/locations" className="hover:text-white transition-colors">
              Locations
            </Link>
            <Link to="/academies/enquiry" className="hover:text-white transition-colors">
              Enquiry Desk
            </Link>
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Main Website
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
