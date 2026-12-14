import { ArrowRight, Clock, Users, Star } from 'lucide-react';

const programs = [
  {
    level: "Beginners",
    icon: <Star className="w-8 h-8" />,
    age: "6-10 years",
    duration: "3 months",
    desc: "Introduction to sports fundamentals, basic skills, and fun activities for young beginners.",
    features: ["Basic skill development", "Fun & fitness", "Team games", "Introduction to rules"]
  },
  {
    level: "Intermediate",
    icon: <Users className="w-8 h-8" />,
    age: "11-15 years",
    duration: "6 months",
    desc: "Advanced skill training, tactical understanding, and competitive preparation.",
    features: ["Advanced techniques", "Match strategy", "Fitness conditioning", "Tournament prep"]
  },
  {
    level: "Advanced",
    icon: <Star className="w-8 h-8" />,
    age: "16+ years",
    duration: "12 months",
    desc: "Elite training for competitive athletes aiming for state and national level competitions.",
    features: ["Elite coaching", "Performance analysis", "Mental conditioning", "Competition readiness"]
  },
  {
    level: "Fitness & Conditioning",
    icon: <Clock className="w-8 h-8" />,
    age: "All ages",
    duration: "Ongoing",
    desc: "Specialised fitness programs to improve strength, speed, agility, and endurance.",
    features: ["Strength training", "Speed drills", "Agility work", "Endurance building"]
  },
  {
    level: "Skill Development",
    icon: <Star className="w-8 h-8" />,
    age: "8+ years",
    duration: "3-6 months",
    desc: "Sport-specific skill training to master techniques and improve performance.",
    features: ["Technique mastery", "Drills & exercises", "Video analysis", "Personal coaching"]
  },
  {
    level: "Special Training Camps",
    icon: <Users className="w-8 h-8" />,
    age: "All ages",
    duration: "1-2 weeks",
    desc: "Intensive short-term camps during holidays with expert guest coaches.",
    features: ["Guest coaches", "Intensive training", "Multi-sport exposure", "Certification"]
  }
];

export default function Programs() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section 
        className="relative h-[50vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/70 to-brand-black"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-7xl text-white mb-4">
            TRAINING <span className="text-gradient">PROGRAMS</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Structured programs for every age and skill level.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div key={index} className="card-hover bg-brand-black border border-white/5 p-8 rounded-lg">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-orange/10 rounded-full mb-6 text-brand-orange">
                  {program.icon}
                </div>
                <h3 className="font-display text-2xl text-white mb-3">{program.level}</h3>
                <div className="flex gap-4 mb-4 text-xs text-brand-gold uppercase tracking-wider">
                  <span>Age: {program.age}</span>
                  <span>•</span>
                  <span>{program.duration}</span>
                </div>
                <p className="text-gray-400 text-sm mb-6">{program.desc}</p>
                <ul className="space-y-2 mb-6">
                  {program.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <span className="w-1.5 h-1.5 bg-brand-orange rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a 
                  href="/join" 
                  className="btn-shine inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white px-5 py-2.5 rounded-sm font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Register Now <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}