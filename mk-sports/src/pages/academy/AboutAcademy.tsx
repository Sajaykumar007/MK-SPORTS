import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Compass, Shield, Target, TrendingUp } from 'lucide-react';
import AcademyPageHero from '../../components/academy/AcademyPageHero';
import { ACADEMY_SPORTS, MAIN_ACADEMY_LOCATION } from '../../data/academyData';
import { ScrollReveal } from '../../components/MotionPrimitives';

const trainingLevels = [
  {
    level: 'Beginners Foundation',
    ages: '6 – 10 Years',
    duration: '3 Months',
    desc: 'Introduction to sports fundamentals, coordination, rules awareness, and enjoyable team activities.',
    points: ['Basic skill development', 'Motor & agility drills', 'Team games', 'Rule fundamentals'],
  },
  {
    level: 'Intermediate Development',
    ages: '11 – 15 Years',
    duration: '6 Months',
    desc: 'Focused technical refinement, tactical understanding, conditioning, and competitive match preparation.',
    points: ['Advanced techniques', 'Match strategy', 'Fitness conditioning', 'Tournament preparation'],
  },
  {
    level: 'Advanced High-Performance',
    ages: '16+ Years',
    duration: '12 Months',
    desc: 'Intensive competitive training geared toward district, state, and national-level representation.',
    points: ['Performance tracking', 'Mental conditioning', 'Match simulation', 'Competition readiness'],
  },
];

const academyStandards = [
  {
    icon: Target,
    title: 'Structured Curriculum',
    desc: 'Every sport follows clear progression benchmarks from grassroots fundamentals to competitive play.',
    accent: 'text-brand-orange',
  },
  {
    icon: Shield,
    title: 'Discipline & Sportsmanship',
    desc: 'Building respect, consistency, teamwork, and resilience on and off the field.',
    accent: 'text-brand-blue',
  },
  {
    icon: TrendingUp,
    title: 'Fitness & Conditioning',
    desc: 'Dedicated speed, agility, strength, and endurance blocks integrated into weekly schedules.',
    accent: 'text-brand-neon',
  },
  {
    icon: Award,
    title: 'Competitive Exposure',
    desc: 'Pathways into inter-school events, district leagues, and Tamil Nadu state tournaments.',
    accent: 'text-brand-gold',
  },
];

export default function AboutAcademy() {
  return (
    <div>
      <AcademyPageHero
        badge="About MK Sports Academy"
        title="ABOUT THE"
        highlight="ACADEMY"
        subtitle="Developing disciplined, confident, and tournament-ready athletes in Coimbatore across six core sports."
        backgroundImage="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Academy Introduction */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.22em] block mb-3">
                Who We Are
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-white mb-6">
                NURTURING TALENT IN <span className="text-gradient">COIMBATORE</span>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                MK Sports Academy is the dedicated athlete-training wing of MK Sports and
                Organisations. Based in {MAIN_ACADEMY_LOCATION.cityStateCountry}, our academy bridges
                grassroots discovery and competitive sports excellence.
              </p>
              <p className="text-gray-400 leading-relaxed mb-6">
                Whether a young athlete is stepping onto the ground for the first time or preparing
                for state-level selection trials, our multi-sport ecosystem ensures structured
                coaching, consistent practice schedules, and supportive mentorship.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="glass-card animated-border rounded-xl p-5">
                  <p className="font-display text-3xl text-brand-orange">{ACADEMY_SPORTS.length}</p>
                  <p className="text-xs text-gray-300 uppercase tracking-wider mt-1">
                    Active Sports
                  </p>
                </div>
                <div className="glass-card animated-border rounded-xl p-5">
                  <p className="font-display text-3xl text-brand-blue">3 Tiers</p>
                  <p className="text-xs text-gray-300 uppercase tracking-wider mt-1">
                    Training Levels
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="relative">
              <div className="animated-border rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1000&auto=format&fit=crop"
                  alt="MK Sports Academy athletes training together"
                  loading="lazy"
                  className="rounded-xl shadow-glass w-full object-cover h-[380px]"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 glass-card border border-brand-orange/40 p-5 rounded-xl max-w-xs">
                <div className="flex items-center gap-2 text-brand-gold text-xs font-bold uppercase tracking-wider mb-1">
                  <Compass className="w-4 h-4" /> Training Philosophy
                </div>
                <p className="text-white text-sm font-medium">
                  Play with Passion. Perform with Pride.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Coaching Standards */}
      <section className="py-20 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-14">
            <span className="text-brand-neon text-xs font-bold uppercase tracking-[0.22em] block mb-2">
              How We Train
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white">
              ACADEMY <span className="text-gradient">PILLARS</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {academyStandards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={idx * 0.08}>
                  <div className="card-hover glass-card animated-border rounded-xl p-7 h-full">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5">
                      <Icon className={`w-6 h-6 ${item.accent}`} />
                    </div>
                    <h3 className="font-display text-2xl text-white mb-2">{item.title}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Structured Training Tiers */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-14">
            <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.22em] block mb-2">
              Athlete Progression
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white">
              TRAINING <span className="text-gradient-electric">LEVELS</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trainingLevels.map((tier, idx) => (
              <ScrollReveal key={tier.level} delay={idx * 0.08}>
                <div className="card-hover glass-card animated-border rounded-xl p-8 flex flex-col h-full">
                  <div className="flex items-center justify-between text-xs uppercase tracking-wider text-brand-gold mb-3">
                    <span>{tier.ages}</span>
                    <span>{tier.duration}</span>
                  </div>
                  <h3 className="font-display text-3xl text-white mb-3">{tier.level}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">{tier.desc}</p>
                  <ul className="space-y-2.5 mt-auto">
                    {tier.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-brand-neon shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-14 text-center flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/academies/sports-coaches"
              className="btn-shine bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-8 py-3.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center justify-center gap-2"
            >
              Explore Sports & Coaches <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/academies/enquiry"
              className="glass-card border border-brand-gold/50 text-brand-gold hover:bg-brand-gold hover:text-brand-black px-8 py-3.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center justify-center"
            >
              Book an Enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
