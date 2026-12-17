import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Camera, Share2, Send, Play, Trophy } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

const quickLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Sports Academy', to: '/academy' },
  { label: 'Academy Portal', to: '/academies' },
  { label: 'Training Programs', to: '/programs' },
  { label: 'Events & Tournaments', to: '/events' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-brand-navy/70 backdrop-blur-xl border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-brand-orange" />
              </div>
              <div>
                <h2 className="font-display text-3xl text-white leading-none">
                  MK <span className="text-gradient">SPORTS</span>
                </h2>
                <p className="text-brand-blue text-[10px] uppercase tracking-[0.2em]">
                  And Organisations
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering athletes through elite sports training, coaching, and global opportunities.
              Building champions in Coimbatore since day one.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 glass-card hover:bg-brand-orange rounded-full flex items-center justify-center transition-all hover:scale-110"
              >
                <Camera className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 glass-card hover:bg-brand-blue rounded-full flex items-center justify-center transition-all hover:scale-110"
              >
                <Share2 className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-10 h-10 glass-card hover:bg-brand-orange rounded-full flex items-center justify-center transition-all hover:scale-110"
              >
                <Send className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="w-10 h-10 glass-card hover:bg-brand-neon rounded-full flex items-center justify-center transition-all hover:scale-110"
              >
                <Play className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl text-white mb-6 tracking-wide">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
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

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-xl text-white mb-6 tracking-wide">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  Coimbatore, Tamil Nadu, India.
                  <br />
                  <span className="text-xs text-gray-500">(Editable Address)</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-blue shrink-0" />
                <span className="text-gray-400 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-neon shrink-0" />
                <span className="text-gray-400 text-sm">info@mksports.in</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="font-display text-xl text-white mb-6 tracking-wide">Join The Academy</h3>
            <p className="text-gray-400 text-sm mb-5 leading-relaxed">
              Ready to start your sports journey? Register today and get a free trial session.
            </p>
            <Link
              to="/join"
              className="btn-shine w-full block text-center bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white py-3.5 rounded-lg font-bold text-sm uppercase tracking-wider transition-all duration-300"
            >
              Register Now
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {CURRENT_YEAR} MK Sports and Organisations. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
