import { ArrowRight } from 'lucide-react';

const sports = [
  {
    name: "Cricket",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop",
    desc: "Professional batting, bowling, and fielding coaching with modern equipment."
  },
  {
    name: "Football",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop",
    desc: "Tactical training, fitness conditioning, and competitive match experience."
  },
  {
    name: "Basketball",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop",
    desc: "Skill development, dribbling, shooting mechanics, and team strategy."
  },
  {
    name: "Badminton",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop",
    desc: "Footwork, smash techniques, and agility training for all age groups."
  }
];

export default function FeaturedSports() {
  return (
    <section className="py-20 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-2">
              OUR <span className="text-gradient">SPORTS ACADEMY</span>
            </h2>
            <p className="text-gray-400 max-w-xl">
              World-class training facilities and expert coaching across multiple disciplines.
            </p>
          </div>
          <a 
            href="/academy" 
            className="btn-shine bg-brand-orange hover:bg-brand-orange-dark text-white px-6 py-3 rounded-sm font-bold text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 w-fit"
          >
            View All Programs
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Sports Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sports.map((sport, index) => (
            <div 
              key={index} 
              className="card-hover group relative h-96 rounded-lg overflow-hidden cursor-pointer"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${sport.image})` }}
              ></div>
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent opacity-90"></div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-3xl text-white mb-2 group-hover:text-brand-orange transition-colors">
                  {sport.name}
                </h3>
                <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {sport.desc}
                </p>
                <div className="flex items-center gap-2 text-brand-gold text-sm font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                  Learn More <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}