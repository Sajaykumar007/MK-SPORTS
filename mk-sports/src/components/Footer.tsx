import { MapPin, Phone, Mail, Camera, Share2, Send, Play } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <h2 className="font-display text-3xl text-white mb-4">
              MK <span className="text-brand-orange">SPORTS</span>
            </h2>
            <p className="text-brand-gold text-xs uppercase tracking-[0.2em] mb-4">
              And Organisations
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering athletes through elite sports training, coaching, and global opportunities. 
              Building champions in Coimbatore since day one.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Instagram" className="w-10 h-10 bg-white/5 hover:bg-brand-orange rounded-full flex items-center justify-center transition-colors">
                <Camera className="w-5 h-5 text-white" />
              </a>
              <a href="#" aria-label="Facebook" className="w-10 h-10 bg-white/5 hover:bg-brand-orange rounded-full flex items-center justify-center transition-colors">
                <Share2 className="w-5 h-5 text-white" />
              </a>
              <a href="#" aria-label="Twitter" className="w-10 h-10 bg-white/5 hover:bg-brand-orange rounded-full flex items-center justify-center transition-colors">
                <Send className="w-5 h-5 text-white" />
              </a>
              <a href="#" aria-label="YouTube" className="w-10 h-10 bg-white/5 hover:bg-brand-orange rounded-full flex items-center justify-center transition-colors">
                <Play className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl text-white mb-6 tracking-wide">Quick Links</h3>
            <ul className="space-y-3">
              {['About Us', 'Sports Academy', 'Training Programs', 'Events & Tournaments', 'Gallery', 'Achievements'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-brand-orange text-sm transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 bg-brand-orange rounded-full"></span>
                    {link}
                  </a>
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
                  Coimbatore, Tamil Nadu, India.<br />
                  <span className="text-xs text-gray-500">(Editable Address)</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-gray-400 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-gray-400 text-sm">info@mksports.in</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h3 className="font-display text-xl text-white mb-6 tracking-wide">Join The Academy</h3>
            <p className="text-gray-400 text-sm mb-4">
              Ready to start your sports journey? Register today and get a free trial session.
            </p>
            <a 
              href="/join" 
              className="btn-shine w-full block text-center bg-brand-orange hover:bg-brand-orange-dark text-white py-3 rounded-sm font-bold text-sm uppercase tracking-wider transition-all duration-300"
            >
              Register Now
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} MK Sports and Organisations. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}