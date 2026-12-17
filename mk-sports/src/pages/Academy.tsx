import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Users } from 'lucide-react';
import PageHero from '../components/PageHero';
import { ScrollReveal } from '../components/MotionPrimitives';

const sports = [
  {
    name: 'Cricket',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop',
    desc: 'Master batting, bowling, and fielding with professional coaching.',
    ages: '8+ years',
    schedule: 'Mon, Wed, Fri - 5:00 PM to 7:00 PM',
  },
  {
    name: 'Football',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop',
    desc: 'Tactical training, fitness, and competitive match experience.',
    ages: '6+ years',
    schedule: 'Tue, Thu, Sat - 5:30 PM to 7:30 PM',
  },
  {
    name: 'Basketball',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop',
    desc: 'Skill development, shooting mechanics, and team strategy.',
    ages: '10+ years',
    schedule: 'Mon, Wed, Fri - 6:00 PM to 8:00 PM',
  },
  {
    name: 'Badminton',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop',
    desc: 'Footwork, smash techniques, and agility training.',
    ages: '7+ years',
    schedule: 'Tue, Thu, Sat - 4:00 PM to 6:00 PM',
  },
  {
    name: 'Volleyball',
    image: 'https://images.unsplash.com/photo-1592656094267-764a45160876?q=80&w=800&auto=format&fit=crop',
    desc: 'Spiking, blocking, serving, and team coordination.',
    ages: '12+ years',
    schedule: 'Mon, Wed, Fri - 4:30 PM to 6:30 PM',
  },
  {
    name: 'Athletics',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=800&auto=format&fit=crop',
    desc: 'Sprint, endurance, jump, and throw events training.',
    ages: '8+ years',
    schedule: 'Daily - 6:00 AM to 8:00 AM',
  },
];

export default function Academy() {
  return (
    <div className="pt-20">
      <PageHero
        badge="Multi-Sport Excellence"
        title="SPORTS"
        highlight="ACADEMY"
        subtitle="World-class coaching across multiple sports disciplines."
        backgroundImage="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Sports Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sports.map((sport, index) => (
              <ScrollReveal key={sport.name} delay={index * 0.06}>
                <div className="card-hover glass-card animated-border group rounded-xl overflow-hidden h-full flex flex-col">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={sport.image}
                      alt={sport.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/30 to-transparent" />
                    <span className="absolute top-4 right-4 glass-card px-3 py-1 rounded-full text-xs font-semibold text-brand-gold flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-brand-blue" />
                      {sport.ages}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display text-3xl text-white mb-2 group-hover:text-brand-orange transition-colors">
                      {sport.name}
                    </h3>
                    <p className="text-gray-300 text-sm mb-5 flex-1">{sport.desc}</p>

                    <div className="flex items-center gap-2 text-xs text-brand-blue uppercase tracking-wider mb-6">
                      <Calendar className="w-4 h-4 shrink-0 text-brand-orange" />
                      <span>{sport.schedule}</span>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        to="/join"
                        className="btn-shine flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-5 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
                      >
                        Enquire Now <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/academies/sports-coaches?sport=${encodeURIComponent(sport.name)}`}
                        className="glass-card border border-white/15 hover:border-brand-blue text-gray-200 hover:text-brand-blue px-4 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors"
                      >
                        Portal
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
