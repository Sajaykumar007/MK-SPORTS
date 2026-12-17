import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from './MotionPrimitives';

const sports = [
  {
    name: 'Cricket',
    tag: '8+ Years',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop',
    desc: 'Professional batting, bowling, and fielding coaching with modern equipment.',
  },
  {
    name: 'Football',
    tag: '6+ Years',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop',
    desc: 'Tactical training, fitness conditioning, and competitive match experience.',
  },
  {
    name: 'Basketball',
    tag: '10+ Years',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop',
    desc: 'Skill development, dribbling, shooting mechanics, and team strategy.',
  },
  {
    name: 'Badminton',
    tag: '7+ Years',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop',
    desc: 'Footwork, smash techniques, and agility training for all age groups.',
  },
];

export default function FeaturedSports() {
  return (
    <section className="py-24 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-brand-neon mb-2">
              Elite Training Disciplines
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white mb-2">
              OUR <span className="text-gradient">SPORTS ACADEMY</span>
            </h2>
            <p className="text-gray-300 max-w-xl">
              World-class training facilities and expert coaching across multiple disciplines.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/academies"
              className="glass-card border border-brand-blue/40 hover:border-brand-blue text-brand-blue px-6 py-3 rounded-lg font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 hover:shadow-glow-blue"
            >
              Open Academy Portal
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/academy"
              className="btn-shine bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-6 py-3 rounded-lg font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2"
            >
              View All Programs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Sports Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sports.map((sport, index) => (
            <ScrollReveal key={sport.name} delay={index * 0.08}>
              <Link
                to="/academy"
                className="card-hover animated-border group relative h-[26rem] rounded-xl overflow-hidden cursor-pointer block border border-white/10"
              >
                <img
                  src={sport.image}
                  alt={sport.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(6,8,15,0.18) 0%, rgba(11,16,30,0.55) 45%, rgba(6,8,15,0.95) 100%)',
                  }}
                />
                <span className="absolute top-4 right-4 glass-card text-brand-gold text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {sport.tag}
                </span>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-3xl text-white mb-2 group-hover:text-brand-orange transition-colors">
                    {sport.name}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4 opacity-90 sm:opacity-0 group-hover:opacity-100 sm:translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                    {sport.desc}
                  </p>
                  <div className="flex items-center gap-2 text-brand-blue text-xs font-bold uppercase tracking-wider sm:opacity-0 group-hover:opacity-100 sm:translate-y-3 group-hover:translate-y-0 transition-all duration-300 delay-75">
                    Explore Program <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
