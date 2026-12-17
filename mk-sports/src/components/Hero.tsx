import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { AnimatedCounter } from './MotionPrimitives';

const heroStats = [
  { value: 100, suffix: '+', label: 'Athletes Trained', accent: 'text-brand-orange' },
  { value: 6, suffix: '', label: 'Sports Disciplines', accent: 'text-brand-blue' },
  { value: 15, suffix: '+', label: 'Tournaments Won', accent: 'text-brand-neon' },
  { value: 50, suffix: '+', label: 'Events Organised', accent: 'text-brand-gold' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-12 border-b border-white/10">
      {/* Layered Background Stadium Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1526976668912-1a811878dd37?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,8,15,0.82) 0%, rgba(11,16,30,0.48) 46%, rgba(6,8,15,0.96) 100%)',
          }}
        />
      </div>

      {/* 3D Layered Stadium Spotlights & Geometric Orbitals */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-brand-blue/15 animate-pulse-glow" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[760px] rounded-full border border-brand-orange/10" />
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[360px] rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0,212,255,0.22) 0%, rgba(255,107,26,0.18) 48%, transparent 75%)',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center my-auto">
        {/* Kinetic Slogan Pill */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 glass-card border border-brand-blue/35 rounded-full px-5 py-2.5 mb-7 shadow-glow-blue"
        >
          <Play className="w-3.5 h-3.5 text-brand-orange fill-brand-orange" />
          <span className="text-brand-gold text-xs sm:text-sm font-bold uppercase tracking-[0.22em]">
            Play with Passion. Perform with Pride.
          </span>
          <Sparkles className="w-3.5 h-3.5 text-brand-blue" />
        </motion.div>

        {/* Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] text-white leading-[0.94] tracking-wide mb-6 drop-shadow-2xl"
        >
          BUILDING <span className="text-gradient">CHAMPIONS.</span>
          <br />
          INSPIRING <span className="text-gradient-electric">FUTURES.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="text-gray-200 text-base sm:text-xl md:text-2xl max-w-3xl mx-auto mb-10 font-normal leading-relaxed drop-shadow-lg"
        >
          Empowering Athletes Through Elite Sports Training, Coaching, and Global Opportunities in
          Coimbatore.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <Link
            to="/academy"
            className="btn-shine w-full sm:w-auto bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-8 py-4 rounded-lg font-bold text-sm sm:text-base uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-glow-orange hover:scale-[1.03]"
          >
            Explore Our Sports
            <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            to="/join"
            className="w-full sm:w-auto glass-card border border-brand-gold/60 text-brand-gold hover:bg-brand-gold hover:text-brand-black px-8 py-4 rounded-lg font-bold text-sm sm:text-base uppercase tracking-wider transition-all duration-300 hover:scale-[1.03]"
          >
            Join Our Academy
          </Link>

          <Link
            to="/events"
            className="w-full sm:w-auto glass-card border border-brand-blue/40 text-white hover:border-brand-blue hover:shadow-glow-blue px-8 py-4 rounded-lg font-bold text-sm sm:text-base uppercase tracking-wider transition-all duration-300 hover:scale-[1.03]"
          >
            Organise an Event
          </Link>
        </motion.div>

        {/* Glassmorphic Live Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card animated-border rounded-xl px-5 py-4 text-center"
            >
              <p className={`font-display text-3xl sm:text-4xl ${stat.accent}`}>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-[11px] sm:text-xs uppercase tracking-widest text-gray-300 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
