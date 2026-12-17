import { Trophy, Medal, Award, Star } from 'lucide-react';
import PageHero from '../components/PageHero';
import { AnimatedCounter, ScrollReveal } from '../components/MotionPrimitives';

const achievements = [
  {
    year: '2026',
    title: 'District Level Cricket Champions',
    desc: 'Our Under-15 cricket team won the Coimbatore District Championship with an outstanding performance.',
    icon: Trophy,
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2026',
    title: 'State Football Tournament Finalists',
    desc: 'MK Sports U-17 football team reached the finals of Tamil Nadu State Championship.',
    icon: Medal,
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2025',
    title: 'Best Sports Academy Award',
    desc: 'Recognised as the Best Emerging Sports Academy in Coimbatore by Tamil Nadu Sports Council.',
    icon: Award,
    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2025',
    title: '100+ Athletes Trained',
    desc: 'Successfully trained and developed over 100 young athletes across multiple sports disciplines.',
    icon: Star,
    image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2024',
    title: 'Badminton Open Tournament Winners',
    desc: 'Our athletes secured top positions in the Coimbatore Open Badminton Tournament.',
    icon: Trophy,
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2024',
    title: 'Community Sports Event Success',
    desc: 'Organised a successful inter-school sports event with participation from 500+ students.',
    icon: Star,
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800&auto=format&fit=crop',
  },
];

export default function Achievements() {
  return (
    <div className="pt-20">
      <PageHero
        badge="Hall of Glory"
        title="OUR"
        highlight="ACHIEVEMENTS"
        subtitle="Milestones that define our journey of excellence."
        backgroundImage="https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Stats */}
      <section className="py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="glass-card animated-border p-6 rounded-xl">
              <p className="font-display text-5xl text-brand-orange mb-2">
                <AnimatedCounter target={100} suffix="+" />
              </p>
              <p className="text-gray-300 text-xs uppercase tracking-wider">Athletes Trained</p>
            </div>
            <div className="glass-card animated-border p-6 rounded-xl">
              <p className="font-display text-5xl text-brand-gold mb-2">
                <AnimatedCounter target={15} suffix="+" />
              </p>
              <p className="text-gray-300 text-xs uppercase tracking-wider">Tournaments Won</p>
            </div>
            <div className="glass-card animated-border p-6 rounded-xl">
              <p className="font-display text-5xl text-brand-blue mb-2">
                <AnimatedCounter target={6} />
              </p>
              <p className="text-gray-300 text-xs uppercase tracking-wider">Sports Disciplines</p>
            </div>
            <div className="glass-card animated-border p-6 rounded-xl">
              <p className="font-display text-5xl text-brand-neon mb-2">
                <AnimatedCounter target={50} suffix="+" />
              </p>
              <p className="text-gray-300 text-xs uppercase tracking-wider">Events Organised</p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-blue block mb-2">
              Championship Record
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">
              MILESTONES OF <span className="text-gradient">EXCELLENCE</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Every achievement is a testament to our athletes&apos; hard work and dedication.
            </p>
          </ScrollReveal>

          <div className="space-y-8">
            {achievements.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={index * 0.05}>
                  <div className="card-hover glass-card animated-border rounded-xl overflow-hidden flex flex-col md:flex-row">
                    <div className="md:w-1/3 h-56 md:h-auto relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-black/60 hidden md:block" />
                    </div>
                    <div className="md:w-2/3 p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 bg-brand-orange/15 border border-brand-orange/30 rounded-2xl flex items-center justify-center text-brand-orange shrink-0">
                          <Icon className="w-7 h-7" />
                        </div>
                        <div>
                          <p className="text-brand-blue text-xs font-bold uppercase tracking-[0.22em]">
                            {item.year}
                          </p>
                          <h3 className="font-display text-2xl sm:text-3xl text-white">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-gray-300 leading-relaxed">{item.desc}</p>
                    </div>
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
