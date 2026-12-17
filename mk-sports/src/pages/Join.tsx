import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import { ScrollReveal } from '../components/MotionPrimitives';

export default function Join() {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    dob: '',
    gender: '',
    mobile: '',
    email: '',
    address: '',
    sport: '',
    level: '',
    timing: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const registrations = JSON.parse(localStorage.getItem('mk_registrations') || '[]');
    registrations.push({ ...formData, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
    localStorage.setItem('mk_registrations', JSON.stringify(registrations));
    setSubmitted(true);
    setFormData({
      studentName: '',
      parentName: '',
      dob: '',
      gender: '',
      mobile: '',
      email: '',
      address: '',
      sport: '',
      level: '',
      timing: '',
    });
  };

  if (submitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center px-4">
        <div className="glass-card animated-border text-center max-w-md w-full p-10 rounded-xl">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-neon/15 border border-brand-neon/30 rounded-full mb-6">
            <CheckCircle className="w-12 h-12 text-brand-neon" />
          </div>
          <h2 className="font-display text-4xl text-white mb-4">REGISTRATION SUCCESSFUL!</h2>
          <p className="text-gray-300 mb-8">
            Thank you for registering with MK Sports. Our team will contact you shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="btn-shine bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-8 py-3.5 rounded-lg font-bold text-sm uppercase tracking-wider"
          >
            Register Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <PageHero
        badge="Athlete Registration"
        title="JOIN"
        highlight="NOW"
        subtitle="Start your journey with MK Sports Academy."
        backgroundImage="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
        compact
      />

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glass-card animated-border p-8 md:p-12 rounded-xl">
              <h2 className="font-display text-3xl sm:text-4xl text-white mb-2">
                REGISTRATION <span className="text-gradient">FORM</span>
              </h2>
              <p className="text-gray-400 text-sm mb-8">Fill in the details below to register.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Student Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Parent/Guardian Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Gender *
                    </label>
                    <select
                      required
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                    Address *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all resize-none"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Sport *
                    </label>
                    <select
                      required
                      value={formData.sport}
                      onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    >
                      <option value="">Select</option>
                      <option>Cricket</option>
                      <option>Football</option>
                      <option>Basketball</option>
                      <option>Badminton</option>
                      <option>Volleyball</option>
                      <option>Athletics</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Training Level *
                    </label>
                    <select
                      required
                      value={formData.level}
                      onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    >
                      <option value="">Select</option>
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-300 uppercase tracking-wider mb-2">
                      Preferred Timing *
                    </label>
                    <select
                      required
                      value={formData.timing}
                      onChange={(e) => setFormData({ ...formData, timing: e.target.value })}
                      className="w-full bg-brand-black/70 border border-white/15 text-white px-4 py-3 rounded-lg focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/40 focus:outline-none transition-all"
                    >
                      <option value="">Select</option>
                      <option>Morning</option>
                      <option>Evening</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-shine w-full bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white py-4 rounded-lg font-bold text-sm uppercase tracking-wider transition-all mt-6"
                >
                  Submit Registration
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
