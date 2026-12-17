import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Send } from 'lucide-react';
import PageHero from '../components/PageHero';
import { ScrollReveal } from '../components/MotionPrimitives';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enquiries = JSON.parse(localStorage.getItem('mk_enquiries') || '[]');
    enquiries.push({ ...formData, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
    localStorage.setItem('mk_enquiries', JSON.stringify(enquiries));
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="pt-20">
      <PageHero
        badge="Connect With Us"
        title="CONTACT"
        highlight="US"
        subtitle="Get in touch with our team."
        backgroundImage="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop"
        compact
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <ScrollReveal>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-blue block mb-2">
                Support Desk
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">GET IN TOUCH</h2>
              <p className="text-gray-300 mb-8">
                Have questions? Want to join our academy or organise an event? Reach out to us!
              </p>

              <div className="space-y-5">
                <div className="glass-card p-4 rounded-xl flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-orange/15 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-brand-orange" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-0.5">Our Location</h3>
                    <p className="text-gray-300 text-sm">Coimbatore, Tamil Nadu, India</p>
                  </div>
                </div>
                <div className="glass-card p-4 rounded-xl flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-blue/15 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-0.5">Phone</h3>
                    <p className="text-gray-300 text-sm">+91 98765 43210</p>
                  </div>
                </div>
                <div className="glass-card p-4 rounded-xl flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-gold/15 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-0.5">Email</h3>
                    <p className="text-gray-300 text-sm">info@mksports.in</p>
                  </div>
                </div>
                <div className="glass-card p-4 rounded-xl flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-neon/15 rounded-xl flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-brand-neon" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-0.5">WhatsApp</h3>
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-neon hover:underline text-sm"
                    >
                      Chat with us on WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-xl overflow-hidden border border-white/10 shadow-glass">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62704.64725470839!2d76.90!3d11.01!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCoimbatore!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Location"
                />
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal delay={0.1}>
              <div className="glass-card animated-border p-8 md:p-10 rounded-xl">
                <h2 className="font-display text-3xl sm:text-4xl text-white mb-6">
                  SEND US A <span className="text-gradient">MESSAGE</span>
                </h2>
                {submitted && (
                  <div className="bg-brand-neon/10 border border-brand-neon/30 text-brand-neon p-4 rounded-lg mb-6 text-sm font-medium">
                    ✓ Message sent successfully! We&apos;ll get back to you soon.
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-shine w-full bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white py-4 rounded-lg font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
