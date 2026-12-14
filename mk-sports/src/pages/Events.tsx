import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const events = [
  {
    title: "MK Sports Cricket League 2026",
    date: "January 15, 2027",
    venue: "Coimbatore District Cricket Ground",
    category: "Tournament",
    status: "upcoming",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop",
    desc: "Annual inter-club cricket tournament featuring top teams from across Tamil Nadu."
  },
  {
    title: "Football Championship 2026",
    date: "February 5, 2027",
    venue: "MK Sports Arena, Coimbatore",
    category: "Championship",
    status: "upcoming",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop",
    desc: "Under-15 and Under-17 football championship with exciting matches and prizes."
  },
  {
    title: "Badminton Open Tournament",
    date: "March 10, 2027",
    venue: "Indoor Sports Complex, Coimbatore",
    category: "Open Tournament",
    status: "upcoming",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop",
    desc: "Open badminton tournament for all age categories with cash prizes."
  }
];

export default function Events() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section 
        className="relative h-[50vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/70 to-brand-black"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-7xl text-white mb-4">
            EVENTS & <span className="text-gradient">TOURNAMENTS</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Compete. Conquer. Celebrate.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="font-display text-3xl text-white mb-2">UPCOMING EVENTS</h2>
            <p className="text-gray-400">Register now and be part of the action.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <div key={index} className="card-hover bg-brand-black border border-white/5 rounded-lg overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-brand-orange text-white text-xs font-bold uppercase px-3 py-1 rounded-sm">
                    {event.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-white mb-3">{event.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{event.desc}</p>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <Calendar className="w-4 h-4 text-brand-orange" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <MapPin className="w-4 h-4 text-brand-orange" />
                      {event.venue}
                    </div>
                  </div>
                  <a 
                    href="/join" 
                    className="btn-shine inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white px-5 py-2.5 rounded-sm font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    Register Now <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}