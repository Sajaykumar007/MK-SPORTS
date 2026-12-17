import { Target, Eye, Heart, Award, Users, TrendingUp } from 'lucide-react';
import PageHero from '../components/PageHero';
import { ScrollReveal } from '../components/MotionPrimitives';

export default function About() {
  const values = [
    { icon: Heart, title: 'Passion', desc: 'We live and breathe sports.', accent: 'text-brand-orange' },
    { icon: Award, title: 'Excellence', desc: 'Striving for the highest standards.', accent: 'text-brand-gold' },
    { icon: Users, title: 'Teamwork', desc: 'Growing together as a community.', accent: 'text-brand-blue' },
    { icon: Target, title: 'Discipline', desc: 'Building character through training.', accent: 'text-brand-neon' },
  ];

  const goals = [
    {
      icon: TrendingUp,
      title: 'Develop Talent',
      desc: 'Identify and nurture young athletes from grassroots level.',
      accent: 'text-brand-orange',
    },
    {
      icon: Award,
      title: 'Win Championships',
      desc: 'Prepare athletes to compete and win at state and national levels.',
      accent: 'text-brand-blue',
    },
    {
      icon: Users,
      title: 'Build Community',
      desc: 'Create a strong sports culture in Coimbatore and beyond.',
      accent: 'text-brand-neon',
    },
  ];

  return (
    <div className="pt-20">
      <PageHero
        badge="Our Heritage & Vision"
        title="ABOUT"
        highlight="US"
        subtitle="Building Champions. Inspiring Futures."
        backgroundImage="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-blue block mb-3">
                Coimbatore Roots
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-white mb-6">
                OUR <span className="text-gradient">STORY</span>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                MK Sports and Organisations was founded with a single vision — to create a
                world-class sports ecosystem in Coimbatore where young athletes can discover their
                potential, train under expert coaches, and compete at the highest levels.
              </p>
              <p className="text-gray-400 leading-relaxed mb-4">
                From grassroots training to elite tournament preparation, we provide a complete
                pathway for athletes of all ages and skill levels. Our commitment to excellence,
                discipline, and sportsmanship has made us a trusted name in Tamil Nadu&apos;s sports
                community.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Today, we continue to grow, empowering hundreds of young athletes and organising
                prestigious tournaments that bring the community together.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.12} className="relative">
              <div className="animated-border rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=800&auto=format&fit=crop"
                  alt="Our Story"
                  loading="lazy"
                  className="rounded-xl shadow-glass w-full object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-gradient-to-br from-brand-orange to-brand-orange-dark p-6 rounded-xl shadow-glow-orange">
                <p className="font-display text-4xl text-white leading-none">MK</p>
                <p className="text-xs text-white/90 uppercase tracking-wider mt-1">Since Day One</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="glass-card animated-border p-10 rounded-xl h-full">
                <div className="w-14 h-14 rounded-2xl bg-brand-orange/15 flex items-center justify-center mb-6">
                  <Eye className="w-8 h-8 text-brand-orange" />
                </div>
                <h3 className="font-display text-3xl text-white mb-4">OUR VISION</h3>
                <p className="text-gray-300 leading-relaxed">
                  To become the leading sports organisation in South India, recognised for
                  developing world-class athletes and promoting a healthy, active lifestyle across
                  all communities.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="glass-card animated-border p-10 rounded-xl h-full">
                <div className="w-14 h-14 rounded-2xl bg-brand-blue/15 flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-brand-blue" />
                </div>
                <h3 className="font-display text-3xl text-white mb-4">OUR MISSION</h3>
                <p className="text-gray-300 leading-relaxed">
                  To provide professional coaching, state-of-the-art facilities, and competitive
                  opportunities that nurture talent, build character, and create future champions.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-neon block mb-2">
              What Defines Us
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">
              CORE <span className="text-gradient">VALUES</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The principles that guide everything we do.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <ScrollReveal key={value.title} delay={index * 0.08}>
                  <div className="card-hover glass-card animated-border p-8 rounded-xl text-center h-full">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-white/5 border border-white/10 rounded-2xl mb-5">
                      <Icon className={`w-6 h-6 ${value.accent}`} />
                    </div>
                    <h3 className="font-display text-2xl text-white mb-2">{value.title}</h3>
                    <p className="text-gray-400 text-sm">{value.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">
              OUR <span className="text-gradient-electric">GOALS</span>
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {goals.map((goal, index) => {
              const Icon = goal.icon;
              return (
                <ScrollReveal key={goal.title} delay={index * 0.08}>
                  <div className="card-hover glass-card animated-border p-8 rounded-xl h-full">
                    <Icon className={`w-8 h-8 ${goal.accent} mb-5`} />
                    <h3 className="font-display text-2xl text-white mb-3">{goal.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{goal.desc}</p>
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
