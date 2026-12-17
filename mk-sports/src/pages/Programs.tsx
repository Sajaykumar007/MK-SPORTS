import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Users, Star } from 'lucide-react';
import PageHero from '../components/PageHero';
import { ScrollReveal } from '../components/MotionPrimitives';

const programs = [
  {
    level: 'Beginners',
    icon: Star,
    age: '6-10 years',
    duration: '3 months',
    desc: 'Introduction to sports fundamentals, basic skills, and fun activities for young beginners.',
    features: ['Basic skill development', 'Fun & fitness', 'Team games', 'Introduction to rules'],
    accent: 'text-brand-orange',
  },
  {
    level: 'Intermediate',
    icon: Users,
    age: '11-15 years',
    duration: '6 months',
    desc: 'Advanced skill training, tactical understanding, and competitive preparation.',
    features: ['Advanced techniques', 'Match strategy', 'Fitness conditioning', 'Tournament prep'],
    accent: 'text-brand-blue',
  },
  {
    level: 'Advanced',
    icon: Star,
    age: '16+ years',
    duration: '12 months',
    desc: 'Elite training for competitive athletes aiming for state and national level competitions.',
    features: ['Elite coaching', 'Performance analysis', 'Mental conditioning', 'Competition readiness'],
    accent: 'text-brand-neon',
  },
  {
    level: 'Fitness & Conditioning',
    icon: Clock,
    age: 'All ages',
    duration: 'Ongoing',
    desc: 'Specialised fitness programs to improve strength, speed, agility, and endurance.',
    features: ['Strength training', 'Speed drills', 'Agility work', 'Endurance building'],
    accent: 'text-brand-gold',
  },
  {
    level: 'Skill Development',
    icon: Star,
    age: '8+ years',
    duration: '3-6 months',
    desc: 'Sport-specific skill training to master techniques and improve performance.',
    features: ['Technique mastery', 'Drills & exercises', 'Video analysis', 'Personal coaching'],
    accent: 'text-brand-blue',
  },
  {
    level: 'Special Training Camps',
    icon: Users,
    age: 'All ages',
    duration: '1-2 weeks',
    desc: 'Intensive short-term camps during holidays with expert guest coaches.',
    features: ['Guest coaches', 'Intensive training', 'Multi-sport exposure', 'Certification'],
    accent: 'text-brand-orange',
  },
];

export default function Programs() {
  return (
    <div className="pt-20">
      <PageHero
        badge="Structured Athlete Progression"
        title="TRAINING"
        highlight="PROGRAMS"
        subtitle="Structured programs for every age and skill level."
        backgroundImage="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Programs Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <ScrollReveal key={program.level} delay={index * 0.06}>
                  <div className="card-hover glass-card animated-border p-8 rounded-xl h-full flex flex-col">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-white/5 border border-white/10 rounded-2xl mb-6">
                      <Icon className={`w-7 h-7 ${program.accent}`} />
                    </div>
                    <h3 className="font-display text-3xl text-white mb-2">{program.level}</h3>
                    <div className="flex gap-3 mb-4 text-xs text-brand-gold uppercase tracking-wider">
                      <span>Age: {program.age}</span>
                      <span>•</span>
                      <span>{program.duration}</span>
                    </div>
                    <p className="text-gray-300 text-sm mb-6 leading-relaxed">{program.desc}</p>
                    <ul className="space-y-2.5 mb-8 flex-1">
                      {program.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2.5 text-sm text-gray-300">
                          <span className="w-1.5 h-1.5 bg-brand-neon rounded-full shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/join"
                      className="btn-shine inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-5 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
                    >
                      Register Now <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
