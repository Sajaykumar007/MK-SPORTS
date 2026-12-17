import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { ScrollReveal } from '../components/MotionPrimitives';

const events = [
  {
    title: 'MK Sports Cricket League 2026',
    date: 'January 15, 2027',
    venue: 'Coimbatore District Cricket Ground',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop',
    desc: 'Annual inter-club cricket tournament featuring top teams from across Tamil Nadu.',
  },
  {
    title: 'Football Championship 2026',
    date: 'February 5, 2027',
    venue: 'MK Sports Arena, Coimbatore',
    category: 'Championship',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop',
    desc: 'Under-15 and Under-17 football championship with exciting matches and prizes.',
  },
  {
    title: 'Badminton Open Tournament',
    date: 'March 10, 2027',
    venue: 'Indoor Sports Complex, Coimbatore',
    category: 'Open Tournament',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop',
    desc: 'Open badminton tournament for all age categories with cash prizes.',
  },
];

export default function Events() {
  return (
    <div className="pt-20">
      <PageHero
        badge="Competitive Calendar"
        title="EVENTS &"
        highlight="TOURNAMENTS"
        subtitle="Compete. Conquer. Celebrate."
        backgroundImage="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Events List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-blue block mb-2">
              Match Schedule
            </span>
            <h2 className="font-display text-4xl text-white mb-2">UPCOMING EVENTS</h2>
            <p className="text-gray-400">Register now and be part of the action.</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <ScrollReveal key={event.title} delay={index * 0.08}>
                <div className="card-hover glass-card animated-border rounded-xl overflow-hidden h-full flex flex-col">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white text-xs font-bold uppercase px-3 py-1 rounded-md shadow-lg">
                      {event.category}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display text-2xl text-white mb-3">{event.title}</h3>
                    <p className="text-gray-300 text-sm mb-5 flex-1">{event.desc}</p>
                    <div className="space-y-2.5 mb-6 pt-4 border-t border-white/10">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Calendar className="w-4 h-4 text-brand-blue shrink-0" />
                        {event.date}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                        {event.venue}
                      </div>
                    </div>
                    <Link
                      to="/join"
                      className="btn-shine inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white px-5 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
                    >
                      Register Now <ArrowRight className="w-4 h-4" />
                    </Link>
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
