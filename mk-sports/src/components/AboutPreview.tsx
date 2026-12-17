import { Link } from 'react-router-dom';
import { ArrowRight, Award, Target, Trophy, Users } from 'lucide-react';
import { ScrollReveal } from './MotionPrimitives';

const features = [
  {
    icon: Trophy,
    title: 'Elite Coaching',
    desc: 'Professional trainers with international exposure guiding young athletes.',
    accent: 'text-brand-orange',
    bgGlow: 'bg-brand-orange/15 group-hover:bg-brand-orange/25',
  },
  {
    icon: Target,
    title: 'Goal Oriented',
    desc: 'Structured training programs designed to build champions from grassroots.',
    accent: 'text-brand-blue',
    bgGlow: 'bg-brand-blue/15 group-hover:bg-brand-blue/25',
  },
  {
    icon: Users,
    title: 'Community First',
    desc: 'Building a strong sports culture and supportive environment in Coimbatore.',
    accent: 'text-brand-neon',
    bgGlow: 'bg-brand-neon/15 group-hover:bg-brand-neon/25',
  },
  {
    icon: Award,
    title: 'Proven Track Record',
    desc: 'Consistent participation and victories in state and national level tournaments.',
    accent: 'text-brand-gold',
    bgGlow: 'bg-brand-gold/15 group-hover:bg-brand-gold/25',
  },
];

export default function AboutPreview() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-brand-blue mb-3">
            The MK Advantage
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            WHY CHOOSE <span className="text-gradient">MK SPORTS?</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            We are not just a sports academy; we are a movement dedicated to nurturing talent,
            building character, and creating future champions in Coimbatore and beyond.
          </p>
        </ScrollReveal>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.title} delay={index * 0.08}>
                <div className="card-hover glass-card animated-border p-8 rounded-xl text-center group h-full flex flex-col items-center">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-colors duration-300 border border-white/10 ${feature.bgGlow}`}
                  >
                    <Icon className={`w-8 h-8 ${feature.accent}`} />
                  </div>
                  <h3 className="font-display text-2xl text-white mb-3 tracking-wide">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.2} className="text-center mt-14">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-brand-gold hover:text-brand-orange font-bold text-sm uppercase tracking-wider transition-colors border-b-2 border-brand-gold/60 hover:border-brand-orange pb-1.5"
          >
            Read Our Full Story
            <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
