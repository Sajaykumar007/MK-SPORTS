import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  MapPin,
  ShieldCheck,
  Target,
  Trophy,
  Users,
} from 'lucide-react';
import {
  ACADEMY_SPORTS,
  MAIN_ACADEMY_LOCATION,
  getCoachCountBySport,
  getCoaches,
  getLocations,
} from '../../data/academyData';
import SportCard from '../../components/academy/SportCard';
import CoachCard from '../../components/academy/CoachCard';
import { AnimatedCounter, ScrollReveal } from '../../components/MotionPrimitives';

const highlights = [
  {
    icon: Trophy,
    title: '6 Competitive Disciplines',
    desc: 'Structured training across Cricket, Football, Basketball, Badminton, Volleyball, and Athletics.',
    accent: 'text-brand-orange',
  },
  {
    icon: Target,
    title: 'Multi-Level Progression',
    desc: 'Clear athlete development pathway spanning Beginner (6–10 yrs), Intermediate (11–15 yrs), and Advanced (16+ yrs).',
    accent: 'text-brand-blue',
  },
  {
    icon: CalendarCheck,
    title: 'Flexible Batch Timings',
    desc: 'Dedicated morning and evening sessions designed around school and college schedules.',
    accent: 'text-brand-neon',
  },
  {
    icon: ShieldCheck,
    title: 'Tournament & Match Readiness',
    desc: 'Skill drills, fitness conditioning, and district & state-level competitive exposure.',
    accent: 'text-brand-gold',
  },
];

export default function AcademyHome() {
  const coaches = getCoaches();
  const locations = getLocations();
  const coachCountBySport = getCoachCountBySport(coaches);

  return (
    <div>
      {/* Academy Hero Banner */}
      <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop')",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,8,15,0.82) 0%, rgba(11,16,30,0.62) 50%, rgba(6,8,15,0.97) 100%)',
            }}
          />
        </div>

        {/* Layered Arena Spotlight */}
        <div
          aria-hidden="true"
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[340px] rounded-full blur-[110px] pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(255,107,26,0.22) 0%, rgba(0,212,255,0.18) 55%, transparent 78%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 glass-card border border-brand-orange/40 rounded-full px-5 py-2 mb-6 shadow-glow-orange"
          >
            <Award className="w-4 h-4 text-brand-orange" />
            <span className="text-brand-gold text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
              MK Sports Academy Portal • Coimbatore
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-display text-5xl sm:text-7xl md:text-8xl text-white leading-[0.95] mb-6 drop-shadow-2xl"
          >
            TRAIN WITH <span className="text-gradient">PURPOSE.</span>
            <br />
            RISE AS A <span className="text-gradient-electric">CHAMPION.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="text-gray-200 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Welcome to the official MK Sports Academy Portal. Explore our six specialized sports
            disciplines, coaching availability, training centres, institutional tie-ups, and direct
            academy admission enquiries.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/academies/enquiry"
              className="btn-shine w-full sm:w-auto bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-8 py-4 rounded-lg font-bold text-sm sm:text-base uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-glow-orange hover:scale-[1.03]"
            >
              Submit Admission Enquiry <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/academies/sports-coaches"
              className="w-full sm:w-auto glass-card border border-brand-blue/50 text-brand-blue hover:bg-brand-blue hover:text-brand-black px-8 py-4 rounded-lg font-bold text-sm sm:text-base uppercase tracking-wider transition-all hover:scale-[1.03]"
            >
              Explore Sports & Coaches
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Academy Key Metrics Bar */}
      <section className="py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card animated-border rounded-xl p-6 text-center">
              <p className="font-display text-4xl sm:text-5xl text-brand-orange mb-1">
                <AnimatedCounter target={ACADEMY_SPORTS.length} />
              </p>
              <p className="text-xs uppercase tracking-widest text-gray-300">Sports Offered</p>
            </div>
            <div className="glass-card animated-border rounded-xl p-6 text-center">
              <p className="font-display text-4xl sm:text-5xl text-brand-blue mb-1">
                <AnimatedCounter target={coaches.length} />
              </p>
              <p className="text-xs uppercase tracking-widest text-gray-300">
                Available Coaches Listed
              </p>
            </div>
            <div className="glass-card animated-border rounded-xl p-6 text-center">
              <p className="font-display text-4xl sm:text-5xl text-brand-neon mb-1">
                <AnimatedCounter target={locations.length} />
              </p>
              <p className="text-xs uppercase tracking-widest text-gray-300">
                {locations.length === 1 ? 'Academy Location' : 'Academy Locations'}
              </p>
            </div>
            <div className="glass-card animated-border rounded-xl p-6 text-center">
              <p className="font-display text-4xl sm:text-5xl text-brand-gold mb-1">6+ Yrs</p>
              <p className="text-xs uppercase tracking-widest text-gray-300">Minimum Entry Age</p>
            </div>
          </div>
        </div>
      </section>

      {/* Academy Introduction & Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.22em] block mb-3">
                Academy Overview
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-white mb-6">
                BUILDING A COMPLETE <span className="text-gradient">ATHLETE PATHWAY</span>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Operating in Coimbatore, Tamil Nadu, MK Sports Academy delivers disciplined,
                age-specific sports training for aspiring athletes from foundational grassroots
                learners to competitive district and state-level squads.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Each discipline follows a structured training calendar with morning and evening
                slots, combining technical skill mastery, physical conditioning, and real match
                readiness.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/academies/about"
                  className="inline-flex items-center gap-2 glass-card border border-brand-gold/50 text-brand-gold hover:bg-brand-gold hover:text-brand-black px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
                >
                  About the Academy <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/academies/locations"
                  className="inline-flex items-center gap-2 glass-card border border-white/15 text-gray-200 hover:border-brand-blue hover:text-brand-blue px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
                >
                  <MapPin className="w-4 h-4" /> View Location & Map
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.title} delay={idx * 0.08}>
                    <div className="card-hover glass-card animated-border rounded-xl p-6 h-full">
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                        <Icon className={`w-6 h-6 ${item.accent}`} />
                      </div>
                      <h3 className="font-display text-2xl text-white mb-2 tracking-wide">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Sports Offered & Coach Counts */}
      <section className="py-20 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-brand-neon text-xs font-bold uppercase tracking-[0.22em] block mb-2">
                Disciplines & Coaching Strength
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-white">
                SPORTS <span className="text-gradient">OFFERED</span>
              </h2>
              <p className="text-gray-300 mt-2 max-w-2xl">
                Browse all six training disciplines with age eligibility, batch schedules, and live
                coach availability.
              </p>
            </div>
            <Link
              to="/academies/sports-coaches"
              className="btn-shine inline-flex items-center gap-2 bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all w-fit"
            >
              All Sports & Coaches <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ACADEMY_SPORTS.map((sport, index) => (
              <ScrollReveal key={sport.id} delay={index * 0.06}>
                <SportCard sport={sport} coachCount={coachCountBySport[sport.name] ?? 0} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching Panel Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.22em] block mb-2">
                Coaching Directory
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-white">
                AVAILABLE <span className="text-gradient">COACHES</span>
              </h2>
            </div>
            <Link
              to="/academies/sports-coaches"
              className="inline-flex items-center gap-2 text-brand-blue hover:text-brand-orange text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Filter Coaches by Sport <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          {coaches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coaches.slice(0, 3).map((coach) => (
                <CoachCard key={coach.id} coach={coach} />
              ))}
            </div>
          ) : (
            <ScrollReveal>
              <div className="glass-card animated-border rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center shrink-0">
                    <Users className="w-7 h-7 text-brand-orange" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl text-white mb-1">
                      COACH PROFILES ARE BEING UPDATED
                    </h3>
                    <p className="text-gray-300 text-sm max-w-2xl">
                      Verified coach profiles will appear here as soon as they are published by the
                      academy administration. You can submit an enquiry for any sport right now and
                      our Coimbatore coaching desk will match you with the right batch.
                    </p>
                  </div>
                </div>
                <Link
                  to="/academies/enquiry"
                  className="btn-shine shrink-0 bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Enquire Now
                </Link>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Enquiry Call-To-Action */}
      <section className="py-20 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal className="glass-card animated-border rounded-2xl p-10 md:p-14">
            <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.22em] block mb-3">
              Admissions & Trial Enquiries
            </span>
            <h2 className="font-display text-4xl sm:text-6xl text-white mb-5">
              READY TO JOIN <span className="text-gradient">MK SPORTS ACADEMY?</span>
            </h2>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8">
              Speak with our academy coordinators at {MAIN_ACADEMY_LOCATION.cityStateCountry} or
              send an enquiry selecting your preferred sport and batch.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/academies/enquiry"
                className="btn-shine w-full sm:w-auto bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-8 py-4 rounded-lg font-bold text-sm uppercase tracking-wider transition-all inline-flex items-center justify-center gap-2"
              >
                Go to Enquiry Form <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/academies/partners"
                className="w-full sm:w-auto glass-card border border-white/20 hover:border-brand-blue text-white hover:text-brand-blue px-8 py-4 rounded-lg font-bold text-sm uppercase tracking-wider transition-all"
              >
                View Partners & Tie-ups
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
