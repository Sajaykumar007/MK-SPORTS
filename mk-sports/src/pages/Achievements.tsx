import { Trophy, Medal, Award, Star } from 'lucide-react';

const achievements = [
  {
    year: "2026",
    title: "District Level Cricket Champions",
    desc: "Our Under-15 cricket team won the Coimbatore District Championship with an outstanding performance.",
    icon: <Trophy className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop"
  },
  {
    year: "2026",
    title: "State Football Tournament Finalists",
    desc: "MK Sports U-17 football team reached the finals of Tamil Nadu State Championship.",
    icon: <Medal className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop"
  },
  {
    year: "2025",
    title: "Best Sports Academy Award",
    desc: "Recognised as the Best Emerging Sports Academy in Coimbatore by Tamil Nadu Sports Council.",
    icon: <Award className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=800&auto=format&fit=crop"
  },
  {
    year: "2025",
    title: "100+ Athletes Trained",
    desc: "Successfully trained and developed over 100 young athletes across multiple sports disciplines.",
    icon: <Star className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=800&auto=format&fit=crop"
  },
  {
    year: "2024",
    title: "Badminton Open Tournament Winners",
    desc: "Our athletes secured top positions in the Coimbatore Open Badminton Tournament.",
    icon: <Trophy className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop"
  },
  {
    year: "2024",
    title: "Community Sports Event Success",
    desc: "Organised a successful inter-school sports event with participation from 500+ students.",
    icon: <Star className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Achievements() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section 
        className="relative h-[50vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/70 to-brand-black"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-7xl text-white mb-4">
            OUR <span className="text-gradient">ACHIEVEMENTS</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Milestones that define our journey of excellence.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-brand-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="font-display text-5xl text-brand-orange mb-2">100+</p>
              <p className="text-gray-400 text-sm uppercase tracking-wider">Athletes Trained</p>
            </div>
            <div>
              <p className="font-display text-5xl text-brand-gold mb-2">15+</p>
              <p className="text-gray-400 text-sm uppercase tracking-wider">Tournaments Won</p>
            </div>
            <div>
              <p className="font-display text-5xl text-brand-orange mb-2">6</p>
              <p className="text-gray-400 text-sm uppercase tracking-wider">Sports Disciplines</p>
            </div>
            <div>
              <p className="font-display text-5xl text-brand-gold mb-2">50+</p>
              <p className="text-gray-400 text-sm uppercase tracking-wider">Events Organised</p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
              MILESTONES OF <span className="text-gradient">EXCELLENCE</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Every achievement is a testament to our athletes' hard work and dedication.
            </p>
          </div>

          <div className="space-y-8">
            {achievements.map((item, index) => (
              <div 
                key={index} 
                className="card-hover bg-brand-dark border border-white/5 rounded-lg overflow-hidden flex flex-col md:flex-row"
              >
                <div className="md:w-1/3 h-56 md:h-auto relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-dark/50 hidden md:block"></div>
                </div>
                <div className="md:w-2/3 p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-brand-orange/10 rounded-full flex items-center justify-center text-brand-orange">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-brand-gold text-xs uppercase tracking-[0.2em]">{item.year}</p>
                      <h3 className="font-display text-2xl text-white">{item.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}