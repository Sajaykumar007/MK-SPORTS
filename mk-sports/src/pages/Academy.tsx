import { ArrowRight } from 'lucide-react';

const sports = [
  {
    name: "Cricket",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop",
    desc: "Master batting, bowling, and fielding with professional coaching.",
    ages: "8+ years",
    schedule: "Mon, Wed, Fri - 5:00 PM to 7:00 PM"
  },
  {
    name: "Football",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop",
    desc: "Tactical training, fitness, and competitive match experience.",
    ages: "6+ years",
    schedule: "Tue, Thu, Sat - 5:30 PM to 7:30 PM"
  },
  {
    name: "Basketball",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop",
    desc: "Skill development, shooting mechanics, and team strategy.",
    ages: "10+ years",
    schedule: "Mon, Wed, Fri - 6:00 PM to 8:00 PM"
  },
  {
    name: "Badminton",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop",
    desc: "Footwork, smash techniques, and agility training.",
    ages: "7+ years",
    schedule: "Tue, Thu, Sat - 4:00 PM to 6:00 PM"
  },
  {
    name: "Volleyball",
    image: "https://images.unsplash.com/photo-1592656094267-764a45160876?q=80&w=800&auto=format&fit=crop",
    desc: "Spiking, blocking, serving, and team coordination.",
    ages: "12+ years",
    schedule: "Mon, Wed, Fri - 4:30 PM to 6:30 PM"
  },
  {
    name: "Athletics",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=800&auto=format&fit=crop",
    desc: "Sprint, endurance, jump, and throw events training.",
    ages: "8+ years",
    schedule: "Daily - 6:00 AM to 8:00 AM"
  }
];

export default function Academy() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section 
        className="relative h-[50vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/70 to-brand-black"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-7xl text-white mb-4">
            SPORTS <span className="text-gradient">ACADEMY</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            World-class coaching across multiple sports disciplines.
          </p>
        </div>
      </section>

      {/* Sports Grid */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sports.map((sport, index) => (
              <div key={index} className="card-hover group bg-brand-black rounded-lg overflow-hidden border border-white/5">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={sport.image} 
                    alt={sport.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-3xl text-white mb-2 group-hover:text-brand-orange transition-colors">
                    {sport.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">{sport.desc}</p>
                  <div className="space-y-2 mb-6">
                    <p className="text-xs text-brand-gold uppercase tracking-wider">
                      <span className="text-gray-500">Age:</span> {sport.ages}
                    </p>
                    <p className="text-xs text-brand-gold uppercase tracking-wider">
                      <span className="text-gray-500">Schedule:</span> {sport.schedule}
                    </p>
                  </div>
                  <a 
                    href="/join" 
                    className="btn-shine inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white px-5 py-2.5 rounded-sm font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    Enquire Now <ArrowRight className="w-4 h-4" />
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